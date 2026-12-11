package com.creatorhub.identity;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import org.springframework.web.server.ResponseStatusException;
class IdentityServiceTest {
 @Test void normalizesEmail(){assertEquals("a@example.com",IdentityService.normalize(" A@EXAMPLE.COM "));}
 @Test void rejectsInvalidPassword(){assertThrows(ResponseStatusException.class,()->IdentityService.checkPassword("short"));assertThrows(ResponseStatusException.class,()->IdentityService.checkPassword("é".repeat(37)));assertDoesNotThrow(()->IdentityService.checkPassword("ExamplePass123!"));}
 @Test void hashesRefreshToken(){assertEquals("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",IdentityService.hash("abc"));}
}
