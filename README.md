# Movie Reservation Platform

This project is a full-stack movie reservation platform built using Django, PostgreSQL, React.js, and Docker. It supports user authentication, movie listings, showtime management, seat booking, and secure payments. The architecture follows a microservices approach, with separate services for authentication, movie management, booking, and payment processing.

## Project Structure

```
movie-reservation-platform
├── backend
│   ├── auth_service
│   ├── movie_service
│   ├── booking_service
│   ├── payment_service
│   └── README.md
├── frontend
│   ├── public
│   ├── src
│   └── README.md
├── docker-compose.yml
├── Dockerfile.backend
├── Dockerfile.frontend
├── .github
│   └── workflows
│       └── ci-cd.yml
├── README.md
└── docs
    ├── architecture.md
    ├── api-spec.md
    └── setup.md
```

## Features

- **User Authentication**: Secure login and registration using JWT tokens.
- **Movie Listings**: Browse available movies with details such as title, genre, and description.
- **Showtime Management**: View and manage showtimes for each movie.
- **Seat Booking**: Select and book seats for a chosen showtime.
- **Secure Payments**: Process payments securely through a payment gateway.

## Technologies Used

- **Backend**: Django, PostgreSQL
- **Frontend**: React.js
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **Microservices Architecture**: Separate services for authentication, movie management, booking, and payment.

## Getting Started

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/movie-reservation-platform.git
   ```

2. Navigate to the project directory:
   ```
   cd movie-reservation-platform
   ```

3. Set up the backend services:
   - Navigate to each service directory (auth_service, movie_service, booking_service, payment_service) and install the required dependencies listed in `requirements.txt`.
   - Run migrations and start the Django server.

4. Set up the frontend:
   - Navigate to the `frontend` directory and install the dependencies using npm:
     ```
     npm install
     ```
   - Start the React application.

5. Use Docker for containerization:
   - Build and run the containers using Docker Compose:
     ```
     docker-compose up --build
     ```

## Documentation

For detailed documentation on the backend services, frontend application, and setup instructions, please refer to the `docs` directory and the respective service README files.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.