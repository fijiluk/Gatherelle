package com.gatherelle.server;

public class AdminSummary {

    private Long id;
    private String firstName;
    private String lastName;
    private String businessName;
    private String bio;
    private String specialties;
    private String serviceArea;
    private String state;
    private String city;
    private String county;
    private String zipCodes;

    public AdminSummary(
            Long id,
            String firstName,
            String lastName,
            String businessName,
            String bio,
            String specialties,
            String serviceArea,
            String state,
            String city,
            String county,
            String zipCodes) {

        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.businessName = businessName;
        this.bio = bio;
        this.specialties = specialties;
        this.serviceArea = serviceArea;
        this.state = state;
        this.city = city;
        this.county = county;
        this.zipCodes = zipCodes;
    }

    public Long getId() {
        return id;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getBusinessName() {
        return businessName;
    }

    public String getBio() {
        return bio;
    }

    public String getSpecialties() {
        return specialties;
    }

    public String getServiceArea() {
        return serviceArea;
    }

    public String getState() {
        return state;
    }

    public String getCity() {
        return city;
    }

    public String getCounty() {
        return county;
    }

    public String getZipCodes() {
        return zipCodes;
    }
}