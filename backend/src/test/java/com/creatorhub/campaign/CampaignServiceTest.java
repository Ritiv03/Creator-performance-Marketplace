package com.creatorhub.campaign;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;
import java.util.Map;
import static org.junit.jupiter.api.Assertions.*;
class CampaignServiceTest {
 @Test void validBudget(){assertDoesNotThrow(()->CampaignService.validateBudget(100,100));}
 @Test void excessiveReward(){assertEquals(400,assertThrows(ResponseStatusException.class,()->CampaignService.validateBudget(100,101)).getStatusCode().value());}
 @Test void draftState(){assertDoesNotThrow(()->CampaignService.requireState(Map.of("status","DRAFT"),"DRAFT"));}
 @Test void lockedState(){assertEquals(409,assertThrows(ResponseStatusException.class,()->CampaignService.requireState(Map.of("status","AWAITING_FUNDING"),"DRAFT")).getStatusCode().value());}
}
