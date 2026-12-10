
package com.gatherelle.server;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.server.ResponseStatusException;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class InquiryController {

    private final InquiryRepository inquiryRepository;
    private final AdminRepository adminRepository;

    private static final List<String> VALID_STATUSES =
        List.of(
            "New",
            "Contacted",
            "Booked",
            "Completed"
        );

    public InquiryController(
            InquiryRepository inquiryRepository,
            AdminRepository adminRepository) {

        this.inquiryRepository = inquiryRepository;
        this.adminRepository = adminRepository;
    }

    // Public client inquiry submission
    @PostMapping("/api/inquiries")
    public Map<String, Object> submitInquiry(
            @RequestBody InquiryRequest request) {

        if (request.getAdminId() == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Please select a party planner."
            );
        }

        Admin admin = adminRepository
            .findById(request.getAdminId())
            .orElseThrow(
                () -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Selected planner was not found."
                )
            );

        Inquiry inquiry = new Inquiry();

        inquiry.setFirstName(request.getFirstName());
        inquiry.setLastName(request.getLastName());
        inquiry.setEmail(request.getEmail());
        inquiry.setPhone(request.getPhone());
        inquiry.setEventType(request.getEventType());
        inquiry.setEventDate(request.getEventDate());
        inquiry.setGuestCount(request.getGuestCount());
        inquiry.setBudgetRange(request.getBudgetRange());
        inquiry.setLocation(request.getLocation());
        inquiry.setDetails(request.getDetails());

        inquiry.setStatus("New");
        inquiry.setAdmin(admin);

        Inquiry savedInquiry =
            inquiryRepository.save(inquiry);

        return Map.of(
            "id", savedInquiry.getId(),
            "message", "Inquiry submitted successfully."
        );
    }

    // Retrieve only the logged-in admin's inquiries
    @GetMapping("/api/admin/inquiries")
    public List<Inquiry> getMyInquiries(
            Authentication authentication) {

        String username = authentication.getName();

        return inquiryRepository
            .findByAdminUsername(username);
    }

    // Retrieve an individual inquiry
    @GetMapping("/api/admin/inquiries/{id}")
    public Inquiry getInquiryById(
            @PathVariable Long id,
            Authentication authentication) {

        String username = authentication.getName();

        return inquiryRepository
            .findByIdAndAdminUsername(id, username)
            .orElseThrow(
                () -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Inquiry not found."
                )
            );
    }

    // Update an inquiry belonging to the logged-in admin
    @PutMapping("/api/admin/inquiries/{id}/status")
    public Inquiry updateInquiryStatus(
            @PathVariable Long id,
            @RequestBody String status,
            Authentication authentication) {

        String username = authentication.getName();

        Inquiry inquiry = inquiryRepository
            .findByIdAndAdminUsername(id, username)
            .orElseThrow(
                () -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Inquiry not found."
                )
            );

        if (!VALID_STATUSES.contains(status)) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid inquiry status."
            );
        }

        inquiry.setStatus(status);

        return inquiryRepository.save(inquiry);
    }
}
