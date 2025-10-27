import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({
  origin: 'http://localhost:8080',
  credentials: true
}));
app.use(express.json());

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  console.log('Login attempt:', { username, password });

  // Check credentials
  if (username === 'Doctor' && password === 'SecurePass123') {
    return res.status(200).json({
      success: true,
      token: 'mock-jwt-token-for-doctor',
      username: 'Doctor',
      name: 'Doctor'
    });
  }

  // Invalid credentials
  return res.status(401).json({
    success: false,
    error: 'Invalid credentials'
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Mock server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Mock server running on http://localhost:${PORT}`);
  console.log('Valid credentials:');
  console.log('  Username: Doctor');
  console.log('  Password: SecurePass123');
});
