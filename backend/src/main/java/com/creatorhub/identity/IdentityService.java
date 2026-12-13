package com.creatorhub.identity;

import java.nio.charset.StandardCharsets;
import java.security.*;
import java.time.Instant;
import java.sql.Timestamp;
import java.util.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class IdentityService {
 private final JdbcTemplate db; private final PasswordEncoder passwords; private final JwtEncoder encoder;
 private final SecureRandom random=new SecureRandom();
 private final String dummyHash;
 public IdentityService(JdbcTemplate db,PasswordEncoder passwords,JwtEncoder encoder){this.db=db;this.passwords=passwords;this.encoder=encoder;this.dummyHash=passwords.encode("not-a-real-account-password");}
 record Account(long id,String email,String hash,String name,String role,String status,long version){}
 public record Session(String accessToken,String refreshToken,String tokenType,long expiresIn){}
 private static ResponseStatusException error(HttpStatus status,String message){return new ResponseStatusException(status,message);}
 static String normalize(String email){return email.strip().toLowerCase(Locale.ROOT);}
 static void checkPassword(String password){if(password==null || password.length()<12 || password.getBytes(StandardCharsets.UTF_8).length>72)throw error(HttpStatus.BAD_REQUEST,"Password must be at least 12 characters and at most 72 UTF-8 bytes");}
 static String hash(String token){try{return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(token.getBytes(StandardCharsets.UTF_8)));}catch(NoSuchAlgorithmException e){throw new IllegalStateException(e);}}
 private List<Account> accounts(String where,Object value){return db.query("SELECT id,email,password_hash,display_name,role,account_status,token_version FROM users WHERE "+where,(r,n)->new Account(r.getLong(1),r.getString(2),r.getString(3),r.getString(4),r.getString(5),r.getString(6),r.getLong(7)),value);}
 private Account account(long id){return accounts("id=?",id).stream().findFirst().orElseThrow(()->error(HttpStatus.UNAUTHORIZED,"Account unavailable"));}
 private Account active(long id){Account a=account(id);if(!a.status.equals("ACTIVE"))throw error(HttpStatus.UNAUTHORIZED,"Account unavailable");return a;}
 private void lock(long id){db.queryForObject("SELECT id FROM users WHERE id=? FOR UPDATE",Long.class,id);}
 private Session issue(Account a){Instant now=Instant.now();String access=encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(),JwtClaimsSet.builder().issuer("creatorhub").subject(Long.toString(a.id)).issuedAt(now).expiresAt(now.plusSeconds(900)).claim("ver",Long.toString(a.version)).claim("role",a.role).build())).getTokenValue();byte[] bytes=new byte[32];random.nextBytes(bytes);String refresh=Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);db.update("INSERT INTO refresh_tokens(token_hash,user_id,expires_at) VALUES(?,?,?)",hash(refresh),a.id,Timestamp.from(now.plusSeconds(1209600)));return new Session(access,refresh,"Bearer",900);}
 @Transactional public Session register(String email,String password,String name,String role,String company){checkPassword(password);String normalized=normalize(email);db.update("INSERT INTO users(email,password_hash,display_name,role) VALUES(?,?,?,?)",normalized,passwords.encode(password),name,role);Account a=accounts("email=?",normalized).getFirst();if(role.equals("BRAND"))db.update("INSERT INTO brand_profiles(user_id,company_name) VALUES(?,?)",a.id,company);else db.update("INSERT INTO creator_profiles(user_id) VALUES(?)",a.id);return issue(a);}
 @Transactional(isolation=Isolation.READ_COMMITTED) public Session login(String email,String password){if(password.getBytes(StandardCharsets.UTF_8).length>72)throw error(HttpStatus.UNAUTHORIZED,"Invalid credentials");List<Account> found=accounts("email=?",normalize(email));if(found.isEmpty()){passwords.matches(password,dummyHash);throw error(HttpStatus.UNAUTHORIZED,"Invalid credentials");}long id=found.getFirst().id;lock(id);Account a=active(id);if(!passwords.matches(password,a.hash))throw error(HttpStatus.UNAUTHORIZED,"Invalid credentials");return issue(a);}
 @Transactional(isolation=Isolation.READ_COMMITTED) public Session refresh(String token){String h=hash(token);List<Long> ids=db.query("SELECT user_id FROM refresh_tokens WHERE token_hash=?",(r,n)->r.getLong(1),h);if(ids.isEmpty())throw error(HttpStatus.UNAUTHORIZED,"Invalid refresh token");long id=ids.getFirst();lock(id);if(db.update("DELETE FROM refresh_tokens WHERE token_hash=? AND expires_at>CURRENT_TIMESTAMP",h)!=1)throw error(HttpStatus.UNAUTHORIZED,"Invalid refresh token");return issue(active(id));}
 @Transactional public void logout(String token){db.update("DELETE FROM refresh_tokens WHERE token_hash=?",hash(token));}
 @Transactional public void changePassword(long id,String oldPassword,String newPassword){checkPassword(newPassword);if(oldPassword.getBytes(StandardCharsets.UTF_8).length>72)throw error(HttpStatus.UNAUTHORIZED,"Invalid credentials");lock(id);Account a=active(id);if(!passwords.matches(oldPassword,a.hash))throw error(HttpStatus.UNAUTHORIZED,"Invalid credentials");db.update("UPDATE users SET password_hash=?,token_version=token_version+1 WHERE id=?",passwords.encode(newPassword),id);db.update("DELETE FROM refresh_tokens WHERE user_id=?",id);}
 public Map<String,Object> me(long id){Account a=active(id);return Map.of("id",a.id,"email",a.email,"displayName",a.name,"role",a.role,"accountStatus",a.status);}
 @Transactional public Map<String,Object> updateName(long id,String name){db.update("UPDATE users SET display_name=? WHERE id=?",name,id);return me(id);}
 private void requireRole(long id,String role){if(!active(id).role.equals(role))throw error(HttpStatus.FORBIDDEN,"Wrong account role");}
 public Map<String,Object> brand(long id){requireRole(id,"BRAND");return db.queryForMap("SELECT user_id AS userId,company_name AS companyName,website,industry FROM brand_profiles WHERE user_id=?",id);}
 public Map<String,Object> creator(long id){requireRole(id,"CREATOR");return db.queryForMap("SELECT user_id AS userId,bio,content_category AS contentCategory FROM creator_profiles WHERE user_id=?",id);}
 @Transactional public Map<String,Object> updateBrand(long id,String company,String website,String industry){requireRole(id,"BRAND");db.update("UPDATE brand_profiles SET company_name=COALESCE(?,company_name),website=COALESCE(?,website),industry=COALESCE(?,industry) WHERE user_id=?",company,website,industry,id);return brand(id);}
 @Transactional public Map<String,Object> updateCreator(long id,String bio,String category){requireRole(id,"CREATOR");db.update("UPDATE creator_profiles SET bio=COALESCE(?,bio),content_category=COALESCE(?,content_category) WHERE user_id=?",bio,category,id);return creator(id);}
}
