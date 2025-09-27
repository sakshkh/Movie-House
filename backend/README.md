# Movie Reservation Platform - Backend Documentation

This document provides an overview of the backend services for the Movie Reservation Platform project. The backend is built using Django and is structured into multiple microservices, each responsible for a specific functionality.

## Microservices Overview

1. **Auth Service**
   - Responsible for user authentication and management.
   - Handles user registration, login, and token generation.

2. **Movie Service**
   - Manages movie listings and details.
   - Provides endpoints to retrieve movie information and manage showtimes.

3. **Booking Service**
   - Handles seat booking and reservation management.
   - Manages the availability of seats for different showtimes.

4. **Payment Service**
   - Processes payments for bookings.
   - Integrates with payment gateways to handle transactions securely.

## Technologies Used

- **Django**: A high-level Python web framework for building web applications.
- **PostgreSQL**: A powerful, open-source relational database system.
- **Docker**: Used for containerization of services to ensure consistency across environments.
- **GitHub Actions**: For CI/CD to automate testing and deployment processes.

## Getting Started

To set up the backend services, follow the instructions in the `docs/setup.md` file. Ensure that you have Docker and Docker Compose installed on your machine.

## Running the Services

Each microservice can be run independently. Use the following commands to start each service:

```bash
# Navigate to the service directory
cd backend/auth_service
# Run the service
python manage.py runserver
```

Repeat the above steps for `movie_service`, `booking_service`, and `payment_service`.

## API Documentation

For detailed API specifications, refer to the `docs/api-spec.md` file.

## Contributing

Contributions are welcome! Please follow the standard GitHub workflow for submitting issues and pull requests.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.