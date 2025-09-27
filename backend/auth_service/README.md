# Movie Reservation Platform - Authentication Service

This directory contains the authentication service for the Movie Reservation Platform. It is built using Django and provides user authentication functionalities.

## Features

- User registration and login
- Password reset and recovery
- Token-based authentication
- User profile management

## Setup

1. **Install Dependencies**: Make sure to install the required Python packages listed in `requirements.txt`.

   ```
   pip install -r requirements.txt
   ```

2. **Database Migrations**: Run the following command to apply database migrations.

   ```
   python manage.py migrate
   ```

3. **Run the Server**: Start the Django development server.

   ```
   python manage.py runserver
   ```

## API Endpoints

- **POST /api/auth/register/**: Register a new user.
- **POST /api/auth/login/**: Log in an existing user.
- **POST /api/auth/logout/**: Log out the current user.
- **POST /api/auth/password/reset/**: Request a password reset.
- **POST /api/auth/password/change/**: Change the user's password.

## Testing

To run the tests for the authentication service, use the following command:

```
python manage.py test
```

## Docker

This service can also be run using Docker. Make sure to build the Docker image and run the container as specified in the main `docker-compose.yml` file.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.