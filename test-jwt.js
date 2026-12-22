// Simple test to verify JWT token functionality
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'super-secret-key'; // Same as in .env.local

// Create a test token
const testToken = jwt.sign({ username: 'admin' }, JWT_SECRET, { expiresIn: '24h' });

console.log('Generated test token:', testToken);
console.log('Token length:', testToken.length);

// Verify the token
try {
  const decoded = jwt.verify(testToken, JWT_SECRET);
  console.log('Token verification successful:', decoded);
} catch (error) {
  console.error('Token verification failed:', error);
}

// Test token parsing (simulate what happens in validateToken)
const authHeader = `Bearer ${testToken}`;
const tokenFromHeader = authHeader.replace('Bearer ', '');
console.log('Token from header:', tokenFromHeader);
console.log('Tokens match:', tokenFromHeader === testToken);