package com.creatorhub.identity;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.http.HttpStatus;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class IdentityController {
 private final IdentityService service;
 public IdentityController(IdentityService service){this.service=service;}
 public record BrandRegistration(@NotBlank @Email @Size(max=254) String email,@NotBlank @Size(min=12,max=72) String password,@NotBlank @Size(max=120) String displayName,@NotBlank @Size(max=200) String companyName){}
 public record CreatorRegistration(@NotBlank @Email @Size(max=254) String email,@NotBlank @Size(min=12,max=72) String password,@NotBlank @Size(max=120) String displayName){}
 public record Login(@NotBlank @Email @Size(max=254) String email,@NotBlank @Size(max=72) String password){}
 public record Refresh(@NotBlank @Pattern(regexp="[A-Za-z0-9_-]{43}") String refreshToken){}
 public record PasswordChange(@NotBlank @Size(max=72) String oldPassword,@NotBlank @Size(min=12,max=72) String newPassword){}
 public record Name(@NotBlank @Size(max=120) String displayName){}
 public record BrandUpdate(@Size(min=1,max=200) String companyName,@Size(max=500) String website,@Size(max=120) String industry){}
 public record CreatorUpdate(@Size(max=2000) String bio,@Size(max=120) String contentCategory){}
 private long id(Jwt jwt){return Long.parseLong(jwt.getSubject());}
 @PostMapping("/auth/register/brand") @ResponseStatus(HttpStatus.CREATED) public IdentityService.Session registerBrand(@Valid @RequestBody BrandRegistration r){return service.register(r.email(),r.password(),r.displayName(),"BRAND",r.companyName());}
 @PostMapping("/auth/register/creator") @ResponseStatus(HttpStatus.CREATED) public IdentityService.Session registerCreator(@Valid @RequestBody CreatorRegistration r){return service.register(r.email(),r.password(),r.displayName(),"CREATOR",null);}
 @PostMapping("/auth/login") public IdentityService.Session login(@Valid @RequestBody Login r){return service.login(r.email(),r.password());}
 @PostMapping("/auth/refresh") public IdentityService.Session refresh(@Valid @RequestBody Refresh r){return service.refresh(r.refreshToken());}
 @PostMapping("/auth/logout") @ResponseStatus(HttpStatus.NO_CONTENT) public void logout(@Valid @RequestBody Refresh r){service.logout(r.refreshToken());}
 @PostMapping("/auth/change-password") @ResponseStatus(HttpStatus.NO_CONTENT) @SecurityRequirement(name="bearerAuth") public void change(@AuthenticationPrincipal Jwt jwt,@Valid @RequestBody PasswordChange r){service.changePassword(id(jwt),r.oldPassword(),r.newPassword());}
 @GetMapping("/users/me") @SecurityRequirement(name="bearerAuth") public Map<String,Object> me(@AuthenticationPrincipal Jwt jwt){return service.me(id(jwt));}
 @PatchMapping("/users/me") @SecurityRequirement(name="bearerAuth") public Map<String,Object> update(@AuthenticationPrincipal Jwt jwt,@Valid @RequestBody Name r){return service.updateName(id(jwt),r.displayName());}
 @GetMapping("/brands/me") @SecurityRequirement(name="bearerAuth") public Map<String,Object> brand(@AuthenticationPrincipal Jwt jwt){return service.brand(id(jwt));}
 @PatchMapping("/brands/me") @SecurityRequirement(name="bearerAuth") public Map<String,Object> updateBrand(@AuthenticationPrincipal Jwt jwt,@Valid @RequestBody BrandUpdate r){return service.updateBrand(id(jwt),r.companyName(),r.website(),r.industry());}
 @GetMapping("/creators/me") @SecurityRequirement(name="bearerAuth") public Map<String,Object> creator(@AuthenticationPrincipal Jwt jwt){return service.creator(id(jwt));}
 @PatchMapping("/creators/me") @SecurityRequirement(name="bearerAuth") public Map<String,Object> updateCreator(@AuthenticationPrincipal Jwt jwt,@Valid @RequestBody CreatorUpdate r){return service.updateCreator(id(jwt),r.bio(),r.contentCategory());}
}
