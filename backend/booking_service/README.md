# Booking Service README

# Booking Service

The Booking Service is a microservice responsible for managing movie seat bookings in the Movie Reservation Platform. It handles user requests for booking seats, checking availability, and managing booking records.

## Features

- User authentication and authorization
- Seat availability checking
- Booking management (create, update, cancel)
- Integration with the Movie Service for showtime details
- Integration with the Payment Service for processing payments

## Technologies Used

- Django: A high-level Python web framework for building the service.
- PostgreSQL: A powerful, open-source object-relational database system for storing booking data.
- Docker: For containerization of the application.
- GitHub Actions: For CI/CD pipeline to automate testing and deployment.

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone https://github.com/yourusername/movie-reservation-platform.git
   cd movie-reservation-platform/backend/booking_service
   ```

2. **Install dependencies:**
   ```
   pip install -r requirements.txt
   ```

3. **Run migrations:**
   ```
   python manage.py migrate
   ```

4. **Start the development server:**
   ```
   python manage.py runserver
   ```

5. **Access the API:**
   The Booking Service API will be available at `http://localhost:8000/api/bookings/`.

## API Documentation

Refer to the [API Specification](../../docs/api-spec.md) for detailed information on the endpoints available in the Booking Service.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License - see the [LICENSE](../../LICENSE) file for details.