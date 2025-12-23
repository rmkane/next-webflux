package com.acme.api.controller;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.time.Duration;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class ApiController {

    @GetMapping("/hello")
    public Mono<Map<String, String>> hello() {
        return Mono.just(Map.of("message", "Hello from WebFlux API!"));
    }

    @GetMapping("/hello/{name}")
    public Mono<Map<String, String>> helloWithName(@PathVariable String name) {
        return Mono.just(Map.of("message", "Hello, " + name + "!"));
    }

    @GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<Map<String, Object>> stream() {
        return Flux.interval(Duration.ofSeconds(1))
                .map(sequence -> {
                    Map<String, Object> event = new HashMap<>();
                    event.put("sequence", sequence);
                    event.put("timestamp", System.currentTimeMillis());
                    event.put("message", "Stream event #" + sequence);
                    return event;
                })
                .take(10); // Limit to 10 events for demo
    }

    @GetMapping("/items")
    public Flux<Map<String, String>> getItems() {
        return Flux.just(
                Map.of("id", "1", "name", "Item 1"),
                Map.of("id", "2", "name", "Item 2"),
                Map.of("id", "3", "name", "Item 3")
        );
    }
}

