# Mock Server Setup

This document explains how to run the mock server for testing the GlaucoVision front-end authentication.

## Installation

First, install the required dependencies:

```bash
npm install
```

Or if you've already installed everything except for the new dependencies:

```bash
npm install express cors
```

## Running the Mock Server

Start the mock server on port 3001:

```bash
npm run mock-server
```

Or directly:

```bash
node mockServer.js
```

You should see:
```
Mock server running on http://localhost:3001
Valid credentials:
  Username: Doctor
  Password: SecurePass123
```

## Running the Front-End

In a separate terminal, start the React development server:

```bash
npm run dev
```

The front-end will run on `http://localhost:8080`.

## API Endpoints

### POST /api/login

**Valid Credentials:**
- Username: `Doctor`
- Password: `SecurePass123`

**Request:**
```json
{
  "username": "Doctor",
  "password": "SecurePass123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "token": "mock-jwt-token-for-doctor",
  "username": "Doctor",
  "name": "Doctor"
}
```

**Error Response (401):**
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

## How It Works

The Vite development server is configured to proxy all `/api/*` requests to `http://localhost:3001`, so your front-end can make requests to `/api/login` and they will automatically be forwarded to the mock server.

## Testing

1. Start the mock server: `npm run mock-server`
2. Start the front-end: `npm run dev`
3. Navigate to http://localhost:8080
4. Use the login credentials above to test authentication


