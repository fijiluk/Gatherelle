package com.gatherelle.server;

import java.util.List;

import org.springframework.security.core.Authentication;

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

    public InquiryController(
            InquiryRepository inquiryRepository,
            AdminRepository adminRepository) {

        this.inquiryRepository = inquiryRepository;
        this.adminRepository = adminRepository;
    }

    // Public client inquiry form
    @PostMapping("/api/inquiries")
    public Inquiry submitInquiry(
            @RequestBody InquiryRequest request) {

        Admin admin = adminRepository
            .findById(request.getAdminId())
            .orElseThrow(
                () -> new RuntimeException(
                    "Selected admin was not found."
                )
            );

        Inquiry inquiry = new Inquiry();

        inquiry.setFirstName(
            request.getFirstName()
        );

        inquiry.setLastName(
            request.getLastName()
        );

        inquiry.setEmail(
            request.getEmail()
        );

        inquiry.setPhone(
            request.getPhone()
        );

        inquiry.setEventType(
            request.getEventType()
        );

        inquiry.setEventDate(
            request.getEventDate()
        );

        inquiry.setGuestCount(
            request.getGuestCount()
        );

        inquiry.setBudgetRange(
            request.getBudgetRange()
        );

        inquiry.setLocation(
            request.getLocation()
        );

        inquiry.setDetails(
            request.getDetails()
        );

        inquiry.setAdmin(admin);

        return inquiryRepository.save(inquiry);
    }

    // Logged-in admin only sees their own inquiries
    @GetMapping("/api/admin/inquiries")
    public List<Inquiry> getMyInquiries(
            Authentication authentication) {

        String username =
            authentication.getName();

        return inquiryRepository
            .findByAdminUsername(username);
    }

    // Admin can only open their own inquiry
    @GetMapping("/api/admin/inquiries/{id}")
    public Inquiry getInquiryById(
            @PathVariable Long id,
            Authentication authentication) {

        String username =
            authentication.getName();

        return inquiryRepository
            .findByIdAndAdminUsername(
                id,
                username
            )
            .orElseThrow(
                () -> new RuntimeException(
                    "Inquiry not found."
                )
            );
    }

    // Admin can only update their own inquiry
    @PutMapping(
        "/api/admin/inquiries/{id}/status"
    )
    public Inquiry updateInquiryStatus(
            @PathVariable Long id,
            @RequestBody String status,
            Authentication authentication) {

        String username =
            authentication.getName();

        Inquiry inquiry =
            inquiryRepository
                .findByIdAndAdminUsername(
                    id,
                    username
                )
                .orElseThrow(
                    () -> new RuntimeException(
                        "Inquiry not found."
                    )
                );

        inquiry.setStatus(status);

        return inquiryRepository.save(inquiry);
    }
}