package com.gatherelle.server;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface InquiryRepository
        extends JpaRepository<Inquiry, Long> {

    List<Inquiry> findByAdminUsername(
        String username
    );

    Optional<Inquiry> findByIdAndAdminUsername(
        Long id,
        String username
    );
}