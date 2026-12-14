package com.creatorhub.campaign;

import java.sql.Statement;
import java.time.LocalDate;
import java.util.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CampaignService {
 private final JdbcTemplate db;
 public CampaignService(JdbcTemplate db){this.db=db;}
 private static final String COLUMNS="id,brand_id,title,brief,currency,budget_minor,reward_minor,status,created_at";
 private static ResponseStatusException error(HttpStatus status,String message){return new ResponseStatusException(status,message);}
 private String role(long user){return db.queryForObject("SELECT role FROM users WHERE id=?",String.class,user);}
 private void brand(long user){if(!"BRAND".equals(role(user)))throw error(HttpStatus.FORBIDDEN,"Brand role required");}
 static void validateBudget(long budget,long reward){if(reward>budget)throw error(HttpStatus.BAD_REQUEST,"Reward exceeds budget");}
 private long insert(String sql,Object... args){var key=new GeneratedKeyHolder();db.update(c->{var p=c.prepareStatement(sql,Statement.RETURN_GENERATED_KEYS);for(int i=0;i<args.length;i++)p.setObject(i+1,args[i]);return p;},key);return Objects.requireNonNull(key.getKey()).longValue();}
 private Map<String,Object> owned(long user,long campaign){brand(user);var rows=db.queryForList("SELECT "+COLUMNS+" FROM campaigns WHERE id=? AND brand_id=? FOR UPDATE",campaign,user);if(rows.isEmpty())throw error(HttpStatus.NOT_FOUND,"Campaign not found");return rows.getFirst();}
 static void requireState(Map<String,Object> row,String state){if(!state.equals(row.get("status")))throw error(HttpStatus.CONFLICT,"Campaign must be "+state);}
 @Transactional public Map<String,Object> create(long user,CampaignController.Draft r){brand(user);validateBudget(r.budgetMinor(),r.rewardMinor());long id=insert("INSERT INTO campaigns(brand_id,title,brief,currency,budget_minor,reward_minor) VALUES(?,?,?,?,?,?)",user,r.title(),r.brief(),r.currency(),r.budgetMinor(),r.rewardMinor());return get(user,id);}
 @Transactional(readOnly=true) public List<Map<String,Object>> list(long user,int offset){if(offset<0)throw error(HttpStatus.BAD_REQUEST,"Invalid offset");String role=role(user);if("BRAND".equals(role))return db.queryForList("SELECT "+COLUMNS+" FROM campaigns WHERE brand_id=? ORDER BY id DESC LIMIT 50 OFFSET ?",user,offset);if("CREATOR".equals(role))return db.queryForList("SELECT "+COLUMNS+" FROM campaigns WHERE status='PUBLISHED' ORDER BY id DESC LIMIT 50 OFFSET ?",offset);throw error(HttpStatus.FORBIDDEN,"Marketplace role required");}
 @Transactional(readOnly=true) public Map<String,Object> get(long user,long campaign){String role=role(user);List<Map<String,Object>> rows;if("BRAND".equals(role))rows=db.queryForList("SELECT "+COLUMNS+" FROM campaigns WHERE id=? AND brand_id=?",campaign,user);else if("CREATOR".equals(role))rows=db.queryForList("SELECT "+COLUMNS+" FROM campaigns WHERE id=? AND status='PUBLISHED'",campaign);else throw error(HttpStatus.FORBIDDEN,"Marketplace role required");if(rows.isEmpty())throw error(HttpStatus.NOT_FOUND,"Campaign not found");var result=new LinkedHashMap<>(rows.getFirst());result.put("deliverables",db.queryForList("SELECT id,platform,content_type,quantity,due_date FROM campaign_deliverables WHERE campaign_id=? ORDER BY id",campaign));return result;}
 @Transactional public Map<String,Object> update(long user,long campaign,CampaignController.Draft r){requireState(owned(user,campaign),"DRAFT");validateBudget(r.budgetMinor(),r.rewardMinor());db.update("UPDATE campaigns SET title=?,brief=?,currency=?,budget_minor=?,reward_minor=? WHERE id=?",r.title(),r.brief(),r.currency(),r.budgetMinor(),r.rewardMinor(),campaign);return get(user,campaign);}
 @Transactional public Map<String,Object> deliverable(long user,long campaign,CampaignController.Deliverable r){requireState(owned(user,campaign),"DRAFT");if(!r.dueDate().isAfter(LocalDate.now()))throw error(HttpStatus.BAD_REQUEST,"Due date must be in future");long id=insert("INSERT INTO campaign_deliverables(campaign_id,platform,content_type,quantity,due_date) VALUES(?,?,?,?,?)",campaign,r.platform(),r.contentType(),r.quantity(),java.sql.Date.valueOf(r.dueDate()));return db.queryForMap("SELECT id,platform,content_type,quantity,due_date FROM campaign_deliverables WHERE id=?",id);}
 @Transactional public void remove(long user,long campaign,long deliverable){requireState(owned(user,campaign),"DRAFT");if(db.update("DELETE FROM campaign_deliverables WHERE id=? AND campaign_id=?",deliverable,campaign)==0)throw error(HttpStatus.NOT_FOUND,"Deliverable not found");}
 @Transactional public Map<String,Object> submit(long user,long campaign){requireState(owned(user,campaign),"DRAFT");Long count=db.queryForObject("SELECT COUNT(*) FROM campaign_deliverables WHERE campaign_id=?",Long.class,campaign);Long expired=db.queryForObject("SELECT COUNT(*) FROM campaign_deliverables WHERE campaign_id=? AND due_date<=CURRENT_DATE",Long.class,campaign);if(count==null||count==0||expired==null||expired>0)throw error(HttpStatus.CONFLICT,"At least one deliverable and future deadlines required");return transition(user,campaign,"AWAITING_FUNDING");}
 @Transactional public Map<String,Object> reopen(long user,long campaign){requireState(owned(user,campaign),"AWAITING_FUNDING");return transition(user,campaign,"DRAFT");}
 @Transactional public Map<String,Object> cancel(long user,long campaign){var row=owned(user,campaign);if(!Set.of("DRAFT","AWAITING_FUNDING").contains(row.get("status")))throw error(HttpStatus.CONFLICT,"Cannot cancel campaign in current state");return transition(user,campaign,"CANCELLED");}
 @Transactional public Map<String,Object> publish(long user,long campaign){requireState(owned(user,campaign),"FUNDED"); Long funded=db.queryForObject("SELECT COUNT(*) FROM campaign_funding f JOIN campaigns c ON c.id=f.campaign_id WHERE c.id=? AND f.amount_minor=c.budget_minor",Long.class,campaign); Long expired=db.queryForObject("SELECT COUNT(*) FROM campaign_deliverables WHERE campaign_id=? AND due_date<=CURRENT_DATE",Long.class,campaign); if(funded==null||funded!=1||expired==null||expired>0)throw error(HttpStatus.CONFLICT,"Verified funding and future deadlines required"); return transition(user,campaign,"PUBLISHED");}
 private Map<String,Object> transition(long user,long campaign,String state){db.update("UPDATE campaigns SET status=? WHERE id=?",state,campaign);return get(user,campaign);}
}
