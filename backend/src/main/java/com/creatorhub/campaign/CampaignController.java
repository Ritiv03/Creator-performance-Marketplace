package com.creatorhub.campaign;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;

@RestController
@RequestMapping("/api/v1/campaigns")
@SecurityRequirement(name="bearerAuth")
public class CampaignController {
 private final CampaignService service;
 public CampaignController(CampaignService service){this.service=service;}
 public record Draft(@NotBlank @Size(max=160) String title,@NotBlank @Size(max=5000) String brief,@NotBlank @Pattern(regexp="INR") String currency,@NotNull @Positive @Max(100000000000L) Long budgetMinor,@NotNull @Positive Long rewardMinor){}
 public record Deliverable(@NotBlank @Size(max=40) String platform,@NotBlank @Size(max=80) String contentType,@NotNull @Min(1) @Max(100) Integer quantity,@NotNull @Future LocalDate dueDate){}
 private long id(Jwt jwt){return Long.parseLong(jwt.getSubject());}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Map<String,Object> create(@AuthenticationPrincipal Jwt jwt,@Valid @RequestBody Draft r){return service.create(id(jwt),r);}
 @GetMapping public List<Map<String,Object>> list(@AuthenticationPrincipal Jwt jwt,@RequestParam(defaultValue="0") @Min(0) int offset){return service.list(id(jwt),offset);}
 @GetMapping("/{campaignId}") public Map<String,Object> get(@AuthenticationPrincipal Jwt jwt,@PathVariable long campaignId){return service.get(id(jwt),campaignId);}
 @PutMapping("/{campaignId}") public Map<String,Object> update(@AuthenticationPrincipal Jwt jwt,@PathVariable long campaignId,@Valid @RequestBody Draft r){return service.update(id(jwt),campaignId,r);}
 @PostMapping("/{campaignId}/deliverables") @ResponseStatus(HttpStatus.CREATED) public Map<String,Object> deliverable(@AuthenticationPrincipal Jwt jwt,@PathVariable long campaignId,@Valid @RequestBody Deliverable r){return service.deliverable(id(jwt),campaignId,r);}
 @DeleteMapping("/{campaignId}/deliverables/{deliverableId}") @ResponseStatus(HttpStatus.NO_CONTENT) public void remove(@AuthenticationPrincipal Jwt jwt,@PathVariable long campaignId,@PathVariable long deliverableId){service.remove(id(jwt),campaignId,deliverableId);}
 @PostMapping("/{campaignId}/submit") public Map<String,Object> submit(@AuthenticationPrincipal Jwt jwt,@PathVariable long campaignId){return service.submit(id(jwt),campaignId);}
 @PostMapping("/{campaignId}/reopen") public Map<String,Object> reopen(@AuthenticationPrincipal Jwt jwt,@PathVariable long campaignId){return service.reopen(id(jwt),campaignId);}
 @PostMapping("/{campaignId}/cancel") public Map<String,Object> cancel(@AuthenticationPrincipal Jwt jwt,@PathVariable long campaignId){return service.cancel(id(jwt),campaignId);}
 @PostMapping("/{campaignId}/publish") public Map<String,Object> publish(@AuthenticationPrincipal Jwt jwt,@PathVariable long campaignId){return service.publish(id(jwt),campaignId);}
}
