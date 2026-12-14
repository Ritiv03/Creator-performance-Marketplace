package com.creatorhub.campaign;
import java.util.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
@RestController
@RequestMapping("/api/v1")
@SecurityRequirement(name="bearerAuth")
public class ParticipationController {
 private final ParticipationService s;
 public ParticipationController(ParticipationService s){this.s=s;}
 private long id(Jwt j){return Long.parseLong(j.getSubject());}
 public record Invite(@NotNull @Positive Long creatorId){}
 @PostMapping("/campaigns/{c}/applications") @ResponseStatus(HttpStatus.CREATED) public Map<String,Object> apply(@AuthenticationPrincipal Jwt j,@PathVariable long c){return s.apply(id(j),c);}
 @PostMapping("/campaigns/{c}/invitations") @ResponseStatus(HttpStatus.CREATED) public Map<String,Object> invite(@AuthenticationPrincipal Jwt j,@PathVariable long c,@Valid @RequestBody Invite r){return s.invite(id(j),c,r.creatorId());}
 @GetMapping("/campaigns/{c}/participations") public List<Map<String,Object>> list(@AuthenticationPrincipal Jwt j,@PathVariable long c,@RequestParam(defaultValue="0") int offset){return s.list(id(j),c,offset);}
 @GetMapping("/creators/me/participations") public List<Map<String,Object>> mine(@AuthenticationPrincipal Jwt j,@RequestParam(defaultValue="0") int offset){return s.mine(id(j),offset);}
 @GetMapping("/campaigns/{c}/participations/{p}") public Map<String,Object> get(@AuthenticationPrincipal Jwt j,@PathVariable long c,@PathVariable long p){return s.get(id(j),c,p);}
 @PostMapping("/campaigns/{c}/participations/{p}/{action}") public Map<String,Object> act(@AuthenticationPrincipal Jwt j,@PathVariable long c,@PathVariable long p,@PathVariable String action){return s.act(id(j),c,p,action);}
 @GetMapping("/creators") public List<Map<String,Object>> creators(@AuthenticationPrincipal Jwt j,@RequestParam(defaultValue="0") int offset){return s.creators(id(j),offset);}
}
