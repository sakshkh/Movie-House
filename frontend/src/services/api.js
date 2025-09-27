import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api'; // Adjust the base URL as needed

// Auth Service
export const login = async (credentials) => {
    return await axios.post(`${API_BASE_URL}/auth/login/`, credentials);
};

export const register = async (userData) => {
    return await axios.post(`${API_BASE_URL}/auth/register/`, userData);
};

// Movie Service
export const fetchMovies = async () => {
    return await axios.get(`${API_BASE_URL}/movies/`);
};

export const fetchMovieDetails = async (movieId) => {
    return await axios.get(`${API_BASE_URL}/movies/${movieId}/`);
};

// Showtime Service
export const fetchShowtimes = async (movieId) => {
    return await axios.get(`${API_BASE_URL}/movies/${movieId}/showtimes/`);
};

// Booking Service
export const bookSeats = async (bookingData) => {
    return await axios.post(`${API_BASE_URL}/bookings/`, bookingData);
};

// Payment Service
export const processPayment = async (paymentData) => {
    return await axios.post(`${API_BASE_URL}/payments/`, paymentData);
};