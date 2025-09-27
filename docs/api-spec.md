# API Specification for Movie Reservation Platform

## Authentication Service

### User Registration
- **Endpoint:** `POST /api/auth/register`
- **Request Body:**
  - `username`: string (required)
  - `email`: string (required)
  - `password`: string (required)
- **Response:**
  - `201 Created`: User registered successfully.
  - `400 Bad Request`: Validation errors.

### User Login
- **Endpoint:** `POST /api/auth/login`
- **Request Body:**
  - `username`: string (required)
  - `password`: string (required)
- **Response:**
  - `200 OK`: Login successful, returns JWT token.
  - `401 Unauthorized`: Invalid credentials.

## Movie Service

### Get Movie Listings
- **Endpoint:** `GET /api/movies`
- **Response:**
  - `200 OK`: Returns a list of movies.

### Get Movie Details
- **Endpoint:** `GET /api/movies/{id}`
- **Response:**
  - `200 OK`: Returns movie details.
  - `404 Not Found`: Movie not found.

## Showtime Service

### Get Showtimes for a Movie
- **Endpoint:** `GET /api/showtimes/{movie_id}`
- **Response:**
  - `200 OK`: Returns showtimes for the specified movie.
  - `404 Not Found`: Movie not found.

## Booking Service

### Book Seats
- **Endpoint:** `POST /api/bookings`
- **Request Body:**
  - `showtime_id`: string (required)
  - `seats`: array of strings (required)
- **Response:**
  - `201 Created`: Booking successful.
  - `400 Bad Request`: Validation errors.

## Payment Service

### Process Payment
- **Endpoint:** `POST /api/payments`
- **Request Body:**
  - `amount`: number (required)
  - `payment_method`: string (required)
- **Response:**
  - `200 OK`: Payment processed successfully.
  - `400 Bad Request`: Validation errors.
  - `402 Payment Required`: Payment failed.

## Error Handling
- All services should return appropriate HTTP status codes and error messages for invalid requests or server errors.

## Security
- All endpoints should be secured with JWT authentication where applicable.