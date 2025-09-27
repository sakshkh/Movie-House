# Payment Service Documentation

This directory contains the payment service for the Movie Reservation Platform. The payment service is responsible for handling all payment-related functionalities, including processing payments, managing payment methods, and ensuring secure transactions.

## Features

- **Secure Payment Processing**: Utilizes industry-standard encryption and security protocols to ensure safe transactions.
- **Payment Method Management**: Allows users to save and manage multiple payment methods.
- **Integration with Payment Gateways**: Supports integration with various payment gateways for processing payments.
- **Transaction History**: Provides users with a history of their transactions for easy tracking and management.

## Setup

To set up the payment service, follow these steps:

1. **Clone the Repository**: Clone the movie reservation platform repository to your local machine.
2. **Navigate to the Payment Service Directory**: 
   ```
   cd backend/payment_service
   ```
3. **Install Dependencies**: Install the required Python packages using pip:
   ```
   pip install -r requirements.txt
   ```
4. **Run Migrations**: Apply database migrations to set up the necessary tables:
   ```
   python manage.py migrate
   ```
5. **Start the Payment Service**: Run the payment service using the following command:
   ```
   python manage.py runserver
   ```

## API Endpoints

The payment service exposes several API endpoints for frontend integration. Refer to the `api-spec.md` file in the `docs` directory for detailed information on the available endpoints and their usage.

## Testing

To run tests for the payment service, use the following command:
```
python manage.py test
```

## Contributing

Contributions to the payment service are welcome! Please follow the standard contribution guidelines outlined in the main repository.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.