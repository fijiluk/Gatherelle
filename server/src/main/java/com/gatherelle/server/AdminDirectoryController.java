package com.gatherelle.server;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admins")
public class AdminDirectoryController {

    private final AdminRepository adminRepository;

    public AdminDirectoryController(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    @GetMapping
    public List<AdminSummary> getAdmins() {
        return adminRepository.findAll()
                .stream()
                .map(admin -> new AdminSummary(
                        admin.getId(),
                        admin.getFirstName(),
                        admin.getLastName(),
                        admin.getBusinessName(),
                        admin.getBio(),
                        admin.getSpecialties(),
                        admin.getServiceArea(),
                        admin.getState(),
                        admin.getCity(),
                        admin.getCounty(),
                        admin.getZipCodes()
                ))
                .toList();
    }
}