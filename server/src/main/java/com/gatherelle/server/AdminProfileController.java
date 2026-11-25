package com.gatherelle.server;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/profile")
public class AdminProfileController {

    private final AdminRepository adminRepository;

    public AdminProfileController(
            AdminRepository adminRepository) {

        this.adminRepository = adminRepository;
    }

    @GetMapping
    public AdminProfileResponse getProfile(
            Authentication authentication) {

        String username =
            authentication.getName();

        Admin admin = adminRepository
            .findByUsername(username)
            .orElseThrow(
                () -> new RuntimeException(
                    "Admin account not found."
                )
            );

        return new AdminProfileResponse(admin);
    }

    @PutMapping
    public AdminProfileResponse updateProfile(
            Authentication authentication,
            @RequestBody AdminProfileRequest request) {

        String username =
            authentication.getName();

        Admin admin = adminRepository
            .findByUsername(username)
            .orElseThrow(
                () -> new RuntimeException(
                    "Admin account not found."
                )
            );

        admin.setFirstName(
            request.getFirstName()
        );

        admin.setLastName(
            request.getLastName()
        );

        admin.setBusinessName(
            request.getBusinessName()
        );

        admin.setEmail(
            request.getEmail()
        );

        admin.setPhone(
            request.getPhone()
        );

        admin.setBio(
            request.getBio()
        );

        admin.setSpecialties(
            request.getSpecialties()
        );

        admin.setServiceArea(
            request.getServiceArea()
        );

        admin.setState(
            request.getState()
        );

        admin.setCity(
            request.getCity()
        );

        admin.setCounty(
            request.getCounty()
        );

        admin.setZipCodes(
            request.getZipCodes()
        );

        Admin updatedAdmin =
            adminRepository.save(admin);

        return new AdminProfileResponse(
            updatedAdmin
        );
    }
}