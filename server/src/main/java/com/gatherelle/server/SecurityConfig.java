 package com.gatherelle.server;

import java.util.List;

import jakarta.servlet.DispatcherType;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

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

@Configuration
public class SecurityConfig {

    @Value("${app.frontend.url:http://localhost:5173}")
    private String frontendUrl;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public UserDetailsService userDetailsService(
            AdminRepository adminRepository) {

        return username -> {

            Admin admin = adminRepository
                .findByUsername(username)
                .orElseThrow(
                    () -> new UsernameNotFoundException(
                        "Admin account not found."
                    )
                );

            return User.builder()
                .username(admin.getUsername())
                .password(admin.getPassword())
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

        provider.setPasswordEncoder(passwordEncoder);

        return new ProviderManager(provider);
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            AuthenticationManager authenticationManager)
            throws Exception {

        http
            .authenticationManager(authenticationManager)

            .cors(cors -> {})

            .csrf(csrf -> {})

            .authorizeHttpRequests(auth -> auth

                .dispatcherTypeMatchers(
                    DispatcherType.ERROR
                ).permitAll()

                // Public planner directory
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/admins"
                ).permitAll()

                // Public inquiry submission
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/inquiries"
                ).permitAll()

                // Public technical support
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/support"
                ).permitAll()

                // Authentication
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/auth/status",
                    "/api/auth/csrf"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/auth/login",
                    "/api/auth/signup",
                    "/api/auth/logout"
                ).permitAll()

                // Protected admin APIs
                .requestMatchers(
                    "/api/admin/**"
                ).hasRole("ADMIN")

                // Block unrecognized API requests
                .requestMatchers(
                    "/api/**"
                ).denyAll()

                // React website pages and static files
                .requestMatchers(
                    HttpMethod.GET,
                    "/",
                    "/index.html",
                    "/assets/**",
                    "/favicon.ico",
                    "/vite.svg",
                    "/planners",
                    "/inquiry",
                    "/inquire",
                    "/help",
                    "/help-center",
                    "/admin",
                    "/admin/login",
                    "/admin/signup",
                    "/admin/profile",
                    "/admin/inquiries/**",
                    "/*.png",
                    "/*.jpg",
                    "/*.jpeg",
                    "/*.svg",
                    "/*.webp"
                ).permitAll()

                .anyRequest().denyAll()
            )

            .exceptionHandling(exception -> exception
                .authenticationEntryPoint(
                    (request, response, authException) ->
                        response.setStatus(401)
                )
            )

            .formLogin(form -> form
                .loginProcessingUrl("/api/auth/login")

                .successHandler(
                    (request, response, authentication) ->
                        response.setStatus(200)
                )

                .failureHandler(
                    (request, response, exception) ->
                        response.setStatus(401)
                )

                .permitAll()
            )

            .logout(logout -> logout
                .logoutUrl("/api/auth/logout")

                .invalidateHttpSession(true)

                .clearAuthentication(true)

                .deleteCookies("JSESSIONID")

                .logoutSuccessHandler(
                    (request, response, authentication) ->
                        response.setStatus(200)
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
            List.of(frontendUrl)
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
