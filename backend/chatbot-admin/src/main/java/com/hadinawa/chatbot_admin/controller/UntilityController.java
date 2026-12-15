package com.hadinawa.chatbot_admin.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class UntilityController {
    @GetMapping("/ping")
    public ResponseEntity<Map> ping(){
        return ResponseEntity.ok(Map.of("status", "ok", "timestamp", LocalDateTime.now()));
    }
}
