# Movie Reservation Platform Setup Instructions

## Prerequisites
Before you begin, ensure you have the following installed on your machine:
- Docker
- Docker Compose
- Node.js and npm
- Python 3.x
- PostgreSQL

## Setting Up the Backend

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/movie-reservation-platform.git
   cd movie-reservation-platform/backend
   ```

2. **Create a PostgreSQL Database**
   - Create a new PostgreSQL database for the project.
   - Update the database settings in the `settings.py` files of each service (auth_service, movie_service, booking_service, payment_service) with your database credentials.

3. **Build and Run the Backend Services**
   ```bash
   docker-compose up --build
   ```

4. **Run Migrations**
   For each service, run the following command:
   ```bash
   docker-compose exec <service_name> python manage.py migrate
   ```
   Replace `<service_name>` with `auth_service`, `movie_service`, `booking_service`, or `payment_service`.

5. **Create a Superuser**
   For the authentication service, create a superuser to access the admin panel:
   ```bash
   docker-compose exec auth_service python manage.py createsuperuser
   ```

## Setting Up the Frontend

1. **Navigate to the Frontend Directory**
   ```bash
   cd ../frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Frontend Application**
   ```bash
   npm start
   ```

## Accessing the Application
- The backend services will be available at `http://localhost:8000`.
- The frontend application will be available at `http://localhost:3000`.

## CI/CD Setup
- The CI/CD pipeline is configured using GitHub Actions. Ensure your repository is connected to GitHub and the `.github/workflows/ci-cd.yml` file is set up correctly to automate testing and deployment.

## Conclusion
You should now have a fully functional movie reservation platform. For further customization and development, refer to the individual service README files for more specific instructions.