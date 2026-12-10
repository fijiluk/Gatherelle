
# Gatherelle

### Every moment deserves a party.

Gatherelle is a full-stack web application designed to connect clients with party planners and simplify event inquiry management.

## Live Website

[Visit Gatherelle](https://gatherelle-220056059494.us-east1.run.app)

## Project Information

- **Developer:** Branel Doss
- **University:** Wilmington University
- **Course:** CSC489 – Senior Project
- **Program:** Bachelor of Science in Computer Science
- **Development Methodology:** Rapid Application Development (RAD)
- **Completion:** December 2026

## Project Overview

Gatherelle provides a centralized platform where potential clients can discover party planners and submit event inquiries. Registered party planners can manage client inquiries, maintain their business profiles, and track the progress of potential events through an administrative dashboard.

The application focuses on simplifying communication and inquiry management. Payment processing, invoicing, and contract management are outside the scope of this project.

## Application Features

### Client Features

- Responsive homepage
- Public party planner directory
- Search by city, county, state, and ZIP code
- Individual party planner profiles
- Online event inquiry submission
- Help Center and frequently asked questions
- Technical support request submission

### Administrative Features

- Admin registration and authentication
- Individual administrative dashboards
- Client inquiry management
- Inquiry searching, filtering, and sorting
- Inquiry detail viewing
- Event status tracking
- Business profile management
- Secure logout

## Technology Stack

| Component | Technology |
| --- | --- |
| Frontend | React |
| Styling | Bootstrap 5 and CSS |
| Frontend Build Tool | Vite |
| Backend | Java 21 |
| Backend Framework | Spring Boot |
| Security | Spring Security |
| Database | Microsoft SQL Server 2022 |
| Database Connectivity | JDBC |
| Object-Relational Mapping | Spring Data JPA and Hibernate |
| Build Management | Maven |
| Containerization | Docker |
| Cloud Hosting | Google Cloud Run |
| Cloud Database | Google Cloud SQL |
| Credential Management | Google Secret Manager |
| Container Registry | Google Artifact Registry |
| Version Control | Git and GitHub |
| Development Environment | Visual Studio Code |
| Database Management | SQL Server Management Studio |

## System Architecture

Gatherelle uses a three-tier application architecture:

1. Presentation Layer — React, Bootstrap 5, and CSS.
2. Application Layer — Java, Spring Boot, and REST APIs.
3. Data Layer — Microsoft SQL Server.

The production React application is packaged with the Spring Boot backend and deployed as a Docker container through Google Cloud Run. Database connectivity is established through the Google Cloud SQL Java Connector.

## Project Structure

    Gatherelle/
    ├── client/
    │   ├── src/
    │   ├── public/
    │   └── package.json
    ├── server/
    │   ├── src/
    │   ├── pom.xml
    │   ├── Dockerfile
    │   ├── .gcloudignore
    │   └── .env.example
    ├── .gitignore
    └── README.md

## Database

Microsoft SQL Server stores application information, including:

- Registered administrators
- Client event inquiries
- Party planner business profiles
- Inquiry statuses
- Technical support requests

The production database is hosted using Google Cloud SQL.

## Security

Gatherelle implements several security measures:

- Spring Security authentication
- BCrypt password hashing
- Role-based access control
- Session-based authentication
- Cross-Site Request Forgery (CSRF) protection
- Cross-Origin Resource Sharing (CORS) configuration
- Protected administrative API endpoints
- HTTPS communication
- HTTP-only session cookies
- Environment-based configuration
- Google Secret Manager for database credentials

Administrators are restricted to accessing their own assigned client inquiries.

Sensitive credentials and database backups are excluded from the repository.

## Local Development

### Prerequisites

- Java Development Kit 21
- Node.js and npm
- Microsoft SQL Server
- SQL Server Management Studio
- Git
- Visual Studio Code

### Clone the Repository

    git clone https://github.com/fijiluk/Gatherelle.git
    cd Gatherelle

### Frontend Setup

    cd client
    npm install
    npm run dev

The frontend development server runs at:

    http://localhost:5173

### Backend Setup

Configure the required environment variables using the provided `.env.example` as a reference.

Required variables include:

- DB_URL
- DB_USERNAME
- DB_PASSWORD

Optional configuration variables include:

- DB_SCHEMA_MODE
- FRONTEND_URL
- SESSION_COOKIE_SECURE
- PORT

Set the environment variables in the running terminal before starting the backend.

From the server directory, run:

    .\mvnw.cmd spring-boot:run

The backend runs at:

    http://localhost:8080

## Cloud Deployment

Gatherelle is deployed through Google Cloud Platform using:

- Google Cloud Run
- Google Cloud SQL for Microsoft SQL Server
- Google Artifact Registry
- Google Cloud Build
- Google Secret Manager
- Docker

The cloud deployment allows the application to operate independently of the local development computer.

## Development Methodology

Rapid Application Development (RAD) was selected to support iterative development, functional prototyping, testing, and continuous improvement throughout the senior project.

The project followed the following development phases:

1. Planning
2. Analysis
3. Design
4. Development
5. Testing
6. Implementation and Maintenance

## Testing

Gatherelle underwent functional, integration, security, usability, and cloud deployment testing.

Testing covered:

- User authentication
- Administrative access restrictions
- Client inquiry submissions
- Planner directory functionality
- Database connectivity
- Administrative dashboard functionality
- Technical support submissions
- CSRF protection
- Cloud deployment functionality

## Maintenance

Ongoing maintenance includes:

- Monitoring application availability
- Maintaining database backups
- Reviewing application logs
- Updating software dependencies
- Addressing technical support requests
- Reviewing security configurations
- Monitoring cloud resource usage
- Implementing future improvements as needed

## Future Enhancements

Potential future improvements include:

- Email notifications
- Calendar integration
- Appointment scheduling
- Advanced reporting and analytics
- Enhanced planner search capabilities
- More granular database access permissions

## Acknowledgments

Gatherelle was developed as part of the CSC489 Senior Project at Wilmington University, demonstrating the practical application of software development, database management, application security, testing, and cloud deployment.

---

Developed by Branel Doss | 2026