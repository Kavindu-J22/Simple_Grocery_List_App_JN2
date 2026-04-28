# Grocery List Mobile App Backend

Secure and clean RESTful API for a Grocery List Mobile App built with Node.js, Express.js, and MongoDB.

## Features
- **User Authentication**: JWT-based Signup and Login with Bcrypt password hashing.
- **Grocery Management**: Full CRUD operations for grocery items.
- **Ownership Control**: Users can only access and manage their own items.
- **Clean Architecture**: Organized folder structure for scalability and maintainability.

## Folder Structure
```
backend/
├── config/             # Database configuration
├── controllers/        # Business logic for routes
├── middleware/         # Custom middleware (Auth, Error handling)
├── models/             # Mongoose schemas
├── routes/             # API route definitions
├── .env                # Environment variables
├── server.js           # Entry point
└── package.json        # Dependencies and scripts
```

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment**:
   The `.env` file is already pre-configured with the MongoDB URI provided.

3. **Run the Server**:
   - For development: `npm run dev`
   - For production: `npm start`

## API Endpoints

### Auth Endpoints
- `POST /api/auth/signup`: Register a new user.
- `POST /api/auth/login`: Login and receive a JWT token.

### Grocery Endpoints (Requires JWT in Header)
- `GET /api/grocery`: Get all items for the logged-in user.
- `POST /api/grocery`: Create a new grocery item.
- `PUT /api/grocery/:id`: Update item details or toggle status.
- `DELETE /api/grocery/:id`: Delete an item.

## Grocery Item Model
- `name`: String (Required)
- `quantity`: String (e.g., "1kg", "2 bottles")
- `category`: String (e.g., "Fruit", "Meat", "Household")
- `isPurchased`: Boolean (Default: false)
- `owner`: Reference to User ID
