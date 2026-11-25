package com.gatherelle.server;

public class AdminProfileResponse {

    private Long id;
    private String firstName;
    private String lastName;
    private String businessName;
    private String email;
    private String phone;
    private String username;
    private String bio;
    private String specialties;
    private String serviceArea;
    private String state;
    private String city;
    private String county;
    private String zipCodes;

    public AdminProfileResponse(Admin admin) {
        this.id = admin.getId();
        this.firstName = admin.getFirstName();
        this.lastName = admin.getLastName();
        this.businessName = admin.getBusinessName();
        this.email = admin.getEmail();
        this.phone = admin.getPhone();
        this.username = admin.getUsername();
        this.bio = admin.getBio();
        this.specialties = admin.getSpecialties();
        this.serviceArea = admin.getServiceArea();
        this.state = admin.getState();
        this.city = admin.getCity();
        this.county = admin.getCounty();
        this.zipCodes = admin.getZipCodes();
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

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getUsername() {
        return username;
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