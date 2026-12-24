
# HTTP Fundamentals

Project 01 of the Frontend Security Learning Series.

A beginner-friendly full-stack application demonstrating
HTTP communication between a React frontend and an
Express.js backend.

## Objective

Understand HTTP requests and responses before learning
advanced web application security concepts.

## Technology Stack

- React.js
- Vite
- JavaScript
- Node.js
- Express.js
- CSS
- Fetch API

## Features

- GET request demonstration
- POST request demonstration
- HTTP status code visualization
- Request and response headers
- Custom HTTP headers
- Basic error handling
- Vite development proxy
- Express information disclosure reduction

## Concepts Covered

- HTTP request and response lifecycle
- HTTP methods
- HTTP status codes
- Request headers
- Response headers
- Request payload
- JSON serialization and deserialization
- Browser DevTools
- Password masking
- HTTP security limitations
- Untrusted frontend data

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Server health check |
| GET | /api/user | Retrieve demo user |
| POST | /api/login | Dummy login demonstration |

## Installation

Clone the repository and install dependencies.

### Backend

    cd server
    npm install
    npm run dev

Backend URL: http://localhost:5000

### Frontend

Open another terminal from the project root.

    cd client
    npm install
    npm run dev

Frontend URL: http://localhost:5173

## Demo Credentials

Username: demo

Password: demo123

These are dummy credentials for educational purposes.

## HTTP Status Codes Demonstrated

- 200 OK
- 400 Bad Request
- 401 Unauthorized

## Security Observations

1. HTTP does not provide transport encryption.
2. POST requests are not automatically secure.
3. Password masking does not encrypt passwords.
4. Request payloads are visible in browser DevTools.
5. Client-provided data cannot be trusted.
6. Custom headers do not prove user identity.
7. Removing X-Powered-By reduces unnecessary
   framework information disclosure.
8. Frontend code must not contain application secrets.

## Security Disclaimer

This application is intended for local educational use.

The login endpoint uses hardcoded dummy credentials
and does not implement real authentication,
password hashing, session management or authorization.

Do not use real credentials or deploy this application
as a production authentication system.

## Learning Series

Project 01 - HTTP Fundamentals

Next Project - HTTPS and TLS Security
