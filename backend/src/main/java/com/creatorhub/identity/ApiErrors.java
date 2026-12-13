package com.creatorhub.identity;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.server.ResponseStatusException;
import java.util.Map;
@RestControllerAdvice
public class ApiErrors {
 @ExceptionHandler(DuplicateKeyException.class) public ResponseEntity<?> duplicate(){return ResponseEntity.status(409).body(Map.of("status",409,"message","Account already exists"));}
 @ExceptionHandler(MethodArgumentNotValidException.class) public ResponseEntity<?> invalid(){return ResponseEntity.badRequest().body(Map.of("status",400,"message","Invalid request fields"));}
 @ExceptionHandler(ResponseStatusException.class) public ResponseEntity<?> status(ResponseStatusException e){return ResponseEntity.status(e.getStatusCode()).body(Map.of("status",e.getStatusCode().value(),"message",e.getReason()==null?"Request failed":e.getReason()));}
}
