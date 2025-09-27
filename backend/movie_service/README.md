# Movie Reservation Platform - Movie Service

## Overview
The Movie Service is a microservice responsible for managing movie listings, including adding, updating, and retrieving movie information. It interacts with the database to store and retrieve movie data and provides APIs for the frontend application to access this information.

## Features
- **Movie Listings**: Create, read, update, and delete movie entries.
- **Showtime Management**: Manage showtimes for each movie.
- **Integration**: Works seamlessly with other microservices such as Booking and Payment Services.

## Setup Instructions
1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd movie-reservation-platform/backend/movie_service
   ```

2. **Install Dependencies**:
   Ensure you have Python and pip installed, then run:
   ```bash
   pip install -r requirements.txt
   ```

3. **Database Configuration**:
   Update the `settings.py` file with your PostgreSQL database credentials.

4. **Run Migrations**:
   Apply database migrations using:
   ```bash
   python manage.py migrate
   ```

5. **Run the Development Server**:
   Start the server with:
   ```bash
   python manage.py runserver
   ```

## API Endpoints
- **GET /movies/**: Retrieve a list of all movies.
- **POST /movies/**: Add a new movie.
- **GET /movies/{id}/**: Retrieve details of a specific movie.
- **PUT /movies/{id}/**: Update a specific movie.
- **DELETE /movies/{id}/**: Delete a specific movie.

## Testing
To run tests for the Movie Service, use:
```bash
python manage.py test
```

## Docker
To build and run the Movie Service using Docker, use the following commands:
```bash
docker-compose up --build
```

## CI/CD
This project is integrated with GitHub Actions for continuous integration and deployment. Ensure that your workflows are set up correctly in the `.github/workflows/ci-cd.yml` file.

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.