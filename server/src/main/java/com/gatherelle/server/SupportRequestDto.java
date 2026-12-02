package com.gatherelle.server;

public record SupportRequestDto(

    String firstName,

    String lastName,

    String email,

    String userType,

    String category,

    String subject,

    String description

) {
}