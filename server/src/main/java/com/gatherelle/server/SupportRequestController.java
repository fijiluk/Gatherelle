package com.gatherelle.server;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/support")
public class SupportRequestController {

    private final SupportRequestRepository
        supportRequestRepository;

    private static final Set<String> USER_TYPES =
        Set.of(
            "Client",
            "Planner",
            "Other"
        );

    private static final Set<String> CATEGORIES =
        Set.of(
            "Account and Login",
            "Planner Profile",
            "Event Inquiry",
            "Website Issue",
            "General Question",
            "Other"
        );

    public SupportRequestController(
        SupportRequestRepository supportRequestRepository
    ) {

        this.supportRequestRepository =
            supportRequestRepository;
    }


    // Submit a new support request

    @PostMapping
    public ResponseEntity<?> submitSupportRequest(
        @RequestBody SupportRequestDto request
    ) {

        if (request == null) {
            return badRequest(
                "Please complete the support request form."
            );
        }


        // Validate first name

        if (!isValid(request.firstName(), 100)) {

            return badRequest(
                "Please enter a valid first name."
            );
        }


        // Validate last name

        if (!isValid(request.lastName(), 100)) {

            return badRequest(
                "Please enter a valid last name."
            );
        }


        // Validate email

        if (!isValid(request.email(), 254)
            || !request.email().trim().matches(
                "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
            )) {

            return badRequest(
                "Please enter a valid email address."
            );
        }


        // Validate user type

        if (request.userType() == null
            || !USER_TYPES.contains(request.userType())) {

            return badRequest(
                "Please select a valid user type."
            );
        }


        // Validate problem category

        if (request.category() == null
            || !CATEGORIES.contains(request.category())) {

            return badRequest(
                "Please select a valid problem category."
            );
        }


        // Validate subject

        if (!isValid(request.subject(), 200)) {

            return badRequest(
                "Please enter a valid subject."
            );
        }


        // Validate description

        if (!isValid(request.description(), 4000)) {

            return badRequest(
                "Please enter a valid problem description."
            );
        }


        // Create support request

        SupportRequest supportRequest =
            new SupportRequest();

        supportRequest.setFirstName(
            request.firstName().trim()
        );

        supportRequest.setLastName(
            request.lastName().trim()
        );

        supportRequest.setEmail(
            request.email().trim()
        );

        supportRequest.setUserType(
            request.userType()
        );

        supportRequest.setCategory(
            request.category()
        );

        supportRequest.setSubject(
            request.subject().trim()
        );

        supportRequest.setDescription(
            request.description().trim()
        );

        supportRequest.setStatus("Open");


        // Save request to SQL Server

        SupportRequest savedRequest =
            supportRequestRepository.save(
                supportRequest
            );


        // Return confirmation

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(Map.of(

                "message",
                "Your support request was submitted successfully.",

                "ticketNumber",
                savedRequest.getTicketNumber(),

                "status",
                savedRequest.getStatus()

            ));
    }


    // Validation helper

    private boolean isValid(
        String value,
        int maxLength
    ) {

        return value != null
            && !value.isBlank()
            && value.trim().length() <= maxLength;
    }


    // Error response helper

    private ResponseEntity<Map<String, String>>
        badRequest(String message) {

        return ResponseEntity
            .badRequest()
            .body(Map.of("message", message));
    }
}