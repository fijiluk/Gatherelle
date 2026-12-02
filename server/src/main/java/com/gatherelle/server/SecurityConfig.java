package com.gatherelle.server;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;

import org.springframework.security.authentication.dao.DaoAuthenticationProvider;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import org.springframework.http.HttpMethod;

@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder();
    }

    @Bean
    public UserDetailsService userDetailsService(
            AdminRepository adminRepository) {

        return username -> {

            Admin admin =
                adminRepository
                    .findByUsername(username)
                    .orElseThrow(
                        () ->
                            new UsernameNotFoundException(
                                "Admin account not found."
                            )
                    );

            return User.builder()
                .username(
                    admin.getUsername()
                )
                .password(
                    admin.getPassword()
                )
                .roles("ADMIN")
                .build();
        };
    }

    @Bean
    public AuthenticationManager authenticationManager(
            UserDetailsService userDetailsService,
            PasswordEncoder passwordEncoder) {

        DaoAuthenticationProvider provider =
            new DaoAuthenticationProvider(
                userDetailsService
            );

        provider.setPasswordEncoder(
            passwordEncoder
        );

        return new ProviderManager(provider);
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            AuthenticationManager authenticationManager)
            throws Exception {

        http
            .authenticationManager(
                authenticationManager
            )

            .cors(cors -> {})

            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                // Public client inquiry submission
                .requestMatchers(
                    "/api/inquiries"
                ).permitAll()

                // Public admin directory
                .requestMatchers(
                    "/api/admins"
                ).permitAll()

                // Login / signup / logout / status
                .requestMatchers(
                    "/api/auth/**"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/support"
                ).permitAll()

                // Protected admin dashboard API
                .requestMatchers(
                    "/api/admin/**"
                ).hasRole("ADMIN")

                .anyRequest().permitAll()
            )

            .exceptionHandling(exception -> exception
                .authenticationEntryPoint(
                    (request,
                     response,
                     authException) -> {

                        response.setStatus(401);
                    }
                )
            )

            .formLogin(form -> form

                .loginProcessingUrl(
                    "/api/auth/login"
                )

                .successHandler(
                    (request,
                     response,
                     authentication) -> {

                        response.setStatus(200);
                    }
                )

                .failureHandler(
                    (request,
                     response,
                     exception) -> {

                        response.setStatus(401);
                    }
                )

                .permitAll()
            )

            .logout(logout -> logout

                .logoutUrl(
                    "/api/auth/logout"
                )

                .logoutSuccessHandler(
                    (request,
                     response,
                     authentication) -> {

                        response.setStatus(200);
                    }
                )

                .deleteCookies(
                    "JSESSIONID"
                )
            );

        return http.build();
    }

    @Bean
    public UrlBasedCorsConfigurationSource
            corsConfigurationSource() {

        CorsConfiguration configuration =
            new CorsConfiguration();

        configuration.setAllowedOrigins(
            List.of(
                "http://localhost:5173"
            )
        );

        configuration.setAllowedMethods(
            List.of(
                "GET",
                "POST",
                "PUT",
                "DELETE",
                "OPTIONS"
            )
        );

        configuration.setAllowedHeaders(
            List.of("*")
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
            "/**",
            configuration
        );

        return source;
    }
}