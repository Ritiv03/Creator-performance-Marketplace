package com.creatorhub.campaign;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import java.util.Map;
import org.springframework.web.server.ResponseStatusException;
class ParticipationServiceTest {
 @Test void application(){assertEquals("APPROVED",ParticipationService.next("APPLIED","approve",true));assertEquals("ACCEPTED",ParticipationService.next("APPROVED","accept",false));}
 @Test void invitation(){assertEquals("ACCEPTED",ParticipationService.next("INVITED","accept",false));}
 @Test void wrongActor(){assertThrows(ResponseStatusException.class,()->ParticipationService.next("INVITED","accept",true));}
 @Test void capacity(){assertDoesNotThrow(()->ParticipationService.capacity(100,70,30));assertThrows(ResponseStatusException.class,()->ParticipationService.capacity(100,70,31));}
 @Test void fundingGate(){assertThrows(ResponseStatusException.class,()->ParticipationService.published(Map.of("status","AWAITING_FUNDING")));}
 @Test void terminal(){assertThrows(ResponseStatusException.class,()->ParticipationService.next("ACCEPTED","withdraw",false));}
}
