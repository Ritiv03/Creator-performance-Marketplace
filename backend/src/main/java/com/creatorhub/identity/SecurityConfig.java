package com.creatorhub.identity;

import java.util.Base64;
import javax.crypto.spec.SecretKeySpec;
import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.Customizer;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.oauth2.core.*;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;

@Configuration
@SecurityScheme(name="bearerAuth", type=SecuritySchemeType.HTTP, scheme="bearer", bearerFormat="JWT")
public class SecurityConfig {
 @Bean SecretKeySpec jwtKey(@Value("${JWT_SECRET}") String secret) {
  byte[] bytes=Base64.getDecoder().decode(secret);
  if(bytes.length<32) throw new IllegalArgumentException("JWT_SECRET must contain at least 32 random bytes in Base64");
  return new SecretKeySpec(bytes,"HmacSHA256");
 }
 @Bean JwtEncoder jwtEncoder(SecretKeySpec key){return new NimbusJwtEncoder(new ImmutableSecret<>(key));}
 @Bean JwtDecoder jwtDecoder(SecretKeySpec key, JdbcTemplate db){
  NimbusJwtDecoder decoder=NimbusJwtDecoder.withSecretKey(key).macAlgorithm(MacAlgorithm.HS256).build();
  decoder.setJwtValidator(new DelegatingOAuth2TokenValidator<>(JwtValidators.createDefaultWithIssuer("creatorhub"), jwt -> {
   try {
    Long count=db.queryForObject("SELECT COUNT(*) FROM users WHERE id=? AND token_version=? AND account_status='ACTIVE'",Long.class,Long.parseLong(jwt.getSubject()),jwt.getClaimAsString("ver"));
    if(count!=null && count==1) return OAuth2TokenValidatorResult.success();
   } catch(IllegalArgumentException e) { /* invalid subject */ }
   return OAuth2TokenValidatorResult.failure(new OAuth2Error("invalid_token","Account or token invalid",null));
  })); return decoder;
 }
 @Bean PasswordEncoder passwordEncoder(){return new BCryptPasswordEncoder(12);}
 @Bean SecurityFilterChain security(HttpSecurity http) throws Exception {
  return http.csrf(c->c.disable()).cors(Customizer.withDefaults()).sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
   .authorizeHttpRequests(a->a.requestMatchers("/api/v1/health","/actuator/health","/swagger-ui/**","/swagger-ui.html","/v3/api-docs/**","/api/v1/auth/register/brand","/api/v1/auth/register/creator","/api/v1/auth/login","/api/v1/auth/refresh","/api/v1/auth/logout").permitAll().requestMatchers("/api/v1/admin/**").access((authentication, context) -> new org.springframework.security.authorization.AuthorizationDecision(authentication.get().getPrincipal() instanceof Jwt jwt && "ADMIN".equals(jwt.getClaimAsString("role")))).anyRequest().authenticated())
   .oauth2ResourceServer(o->o.jwt(Customizer.withDefaults())).build();
 }
}
