package com.creatorhub.pilot;
import java.util.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
@RestController @RequestMapping("/api/v1") @SecurityRequirement(name="bearerAuth")
public class PilotController {
 private final PilotService s;
 public PilotController(PilotService s){this.s=s;}
 private long u(Jwt j){return Long.parseLong(j.getSubject());}
 public record Funding(@NotNull @Positive Long amountMinor,@NotBlank @Size(max=160) String reference){}
 public record Reference(@NotBlank @Size(max=160) String reference){}
 public record Submission(@NotNull @Positive Long deliverableId,@NotNull @Positive Integer slot,@NotBlank @Size(max=1000) @Pattern(regexp="https://[^\\s]+") String url){}
 public record Url(@NotBlank @Size(max=1000) @Pattern(regexp="https://[^\\s]+") String url){}
 public record Review(@NotNull Boolean approve,@Size(max=1000) String note){}
 public record Report(@NotNull @PositiveOrZero Long views,@NotNull @PositiveOrZero Long clicks,@NotNull @PositiveOrZero Long conversions,@NotBlank @Size(max=1000) String evidence){}
 public record Reason(@NotBlank @Size(max=2000) String reason){}
 @PostMapping("/admin/campaigns/{c}/funding") public Object fund(@AuthenticationPrincipal Jwt j,@PathVariable long c,@Valid @RequestBody Funding b){return s.fund(u(j),c,b.amountMinor(),b.reference());}
 @PostMapping("/participations/{p}/content") public Object submit(@AuthenticationPrincipal Jwt j,@PathVariable long p,@Valid @RequestBody Submission b){return s.submit(u(j),p,b.deliverableId(),b.slot(),b.url());}
 @GetMapping("/participations/{p}/content") public Object content(@AuthenticationPrincipal Jwt j,@PathVariable long p){return s.content(u(j),p);}
 @PostMapping("/participations/{p}/content/{id}/review") public Object review(@AuthenticationPrincipal Jwt j,@PathVariable long p,@PathVariable long id,@Valid @RequestBody Review b){return s.review(u(j),p,id,b.approve(),b.note());}
 @PostMapping("/participations/{p}/content/{id}/publish") public Object publish(@AuthenticationPrincipal Jwt j,@PathVariable long p,@PathVariable long id,@Valid @RequestBody Url b){return s.publish(u(j),p,id,b.url());}
 @PostMapping("/participations/{p}/content/{id}/performance") public Object report(@AuthenticationPrincipal Jwt j,@PathVariable long p,@PathVariable long id,@Valid @RequestBody Report b){return s.report(u(j),p,id,b.views(),b.clicks(),b.conversions(),b.evidence());}
 @PostMapping("/admin/participations/{p}/content/{id}/verify") public Object verify(@AuthenticationPrincipal Jwt j,@PathVariable long p,@PathVariable long id){return s.verify(u(j),p,id);}
 @PostMapping("/admin/participations/{p}/earnings") public Object earn(@AuthenticationPrincipal Jwt j,@PathVariable long p){return s.earn(u(j),p);}
 @PostMapping("/admin/participations/{p}/payout") public Object payout(@AuthenticationPrincipal Jwt j,@PathVariable long p,@Valid @RequestBody Reference b){return s.payout(u(j),p,b.reference());}
 @GetMapping("/earnings") public Object earnings(@AuthenticationPrincipal Jwt j){return s.earnings(u(j));}
 @GetMapping("/campaigns/{c}/ledger") public Object ledger(@AuthenticationPrincipal Jwt j,@PathVariable long c){return s.ledger(u(j),c);}
 @PostMapping("/participations/{p}/disputes") public Object dispute(@AuthenticationPrincipal Jwt j,@PathVariable long p,@Valid @RequestBody Reason b){return s.dispute(u(j),p,b.reason());}
 @GetMapping("/participations/{p}/disputes") public Object disputes(@AuthenticationPrincipal Jwt j,@PathVariable long p){return s.disputes(u(j),p);}
 @PostMapping("/admin/participations/{p}/disputes/{id}/resolve") public Object resolve(@AuthenticationPrincipal Jwt j,@PathVariable long p,@PathVariable long id,@Valid @RequestBody Reason b){return s.resolve(u(j),p,id,b.reason());}
 @GetMapping("/notifications") public Object notifications(@AuthenticationPrincipal Jwt j){return s.notifications(u(j));}
 @PostMapping("/notifications/{id}/read") public void read(@AuthenticationPrincipal Jwt j,@PathVariable long id){s.read(u(j),id);}
 @GetMapping("/admin/audit") public Object audit(@AuthenticationPrincipal Jwt j){return s.auditList(u(j));}
 @GetMapping("/admin/dashboard") public Object dashboard(@AuthenticationPrincipal Jwt j){return s.dashboard(u(j));}
 @PostMapping("/admin/campaigns/{c}/complete") public Object complete(@AuthenticationPrincipal Jwt j,@PathVariable long c){return s.close(u(j),c);}
}
