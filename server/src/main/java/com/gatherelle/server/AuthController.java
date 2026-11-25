package com.gatherelle.server;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.authentication
        .AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder) {

        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(
            @RequestBody AdminSignupRequest request) {

        if (adminRepository.existsByUsername(
                request.getUsername())) {

            return ResponseEntity
                .status(HttpStatus.CONFLICT)
                .body(
                    Map.of(
                        "message",
                        "Username is already in use."
                    )
                );
        }

        if (adminRepository.existsByEmail(
                request.getEmail())) {

            return ResponseEntity
                .status(HttpStatus.CONFLICT)
                .body(
                    Map.of(
                        "message",
                        "Email is already registered."
                    )
                );
        }

        Admin admin = new Admin();

        admin.setFirstName(request.getFirstName());
        admin.setLastName(request.getLastName());
        admin.setEmail(request.getEmail());
        admin.setUsername(request.getUsername());

        admin.setPassword(
            passwordEncoder.encode(
                request.getPassword()
            )
        );

        adminRepository.save(admin);

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(
                Map.of(
                    "message",
                    "Admin account created successfully."
                )
            );
    }

    @GetMapping("/status")
    public Map<String, Object> getStatus(
            Authentication authentication) {

        boolean authenticated =
            authentication != null
            && authentication.isAuthenticated()
            && !(authentication
                instanceof AnonymousAuthenticationToken);

        return Map.of(
            "authenticated",
            authenticated
        );
    }
}