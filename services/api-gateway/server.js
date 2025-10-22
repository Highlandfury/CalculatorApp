const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const axios = require('axios');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3002;

// Service URLs
const BASIC_OPS_SERVICE_URL = process.env.BASIC_OPS_SERVICE_URL || 'http://localhost:5020';
const SCIENTIFIC_OPS_SERVICE_URL = process.env.SCIENTIFIC_OPS_SERVICE_URL || 'http://localhost:5001';
const HISTORY_SERVICE_URL = process.env.HISTORY_SERVICE_URL || 'http://localhost:3001';

// Middleware
app.use(helmet());
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
app.use(morgan('combined'));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limit each IP to 1000 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    services: {
      basicOps: BASIC_OPS_SERVICE_URL,
      scientificOps: SCIENTIFIC_OPS_SERVICE_URL,
      history: HISTORY_SERVICE_URL
    }
  });
});

// Proxy function with error handling
const proxyRequest = async (req, res, serviceUrl, path) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${serviceUrl}${path}`,
      data: req.body,
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });
    
    res.status(response.status).json(response.data);
  } catch (error) {
    console.error(`Error proxying to ${serviceUrl}${path}:`, error.message);
    
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else if (error.code === 'ECONNREFUSED') {
      res.status(503).json({ 
        error: 'Service unavailable', 
        message: 'The requested service is currently unavailable' 
      });
    } else {
      res.status(500).json({ 
        error: 'Internal server error', 
        message: 'An unexpected error occurred' 
      });
    }
  }
};

// Basic operations routes
app.use('/api/basic', (req, res) => {
  const path = req.url;
  proxyRequest(req, res, BASIC_OPS_SERVICE_URL, path);
});

// Scientific operations routes
app.use('/api/scientific', (req, res) => {
  const path = req.url;
  proxyRequest(req, res, SCIENTIFIC_OPS_SERVICE_URL, path);
});

// History service routes
app.use('/api/history', (req, res) => {
  const path = req.url;
  proxyRequest(req, res, HISTORY_SERVICE_URL, path);
});

// API documentation
app.get('/api', (req, res) => {
  res.json({
    name: 'Calculator API Gateway',
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      basicOperations: {
        add: 'POST /api/basic/add',
        subtract: 'POST /api/basic/subtract',
        multiply: 'POST /api/basic/multiply',
        divide: 'POST /api/basic/divide',
        percentage: 'POST /api/basic/percentage'
      },
      scientificOperations: {
        sin: 'POST /api/scientific/sin',
        cos: 'POST /api/scientific/cos',
        tan: 'POST /api/scientific/tan',
        log: 'POST /api/scientific/log',
        ln: 'POST /api/scientific/ln',
        sqrt: 'POST /api/scientific/sqrt',
        power: 'POST /api/scientific/power',
        factorial: 'POST /api/scientific/factorial'
      },
      history: {
        getHistory: 'GET /api/history',
        saveCalculation: 'POST /api/history',
        clearHistory: 'DELETE /api/history'
      }
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Not found', 
    message: 'The requested endpoint does not exist' 
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({ 
    error: 'Internal server error', 
    message: 'An unexpected error occurred' 
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`Basic Operations Service: ${BASIC_OPS_SERVICE_URL}`);
  console.log(`Scientific Operations Service: ${SCIENTIFIC_OPS_SERVICE_URL}`);
  console.log(`History Service: ${HISTORY_SERVICE_URL}`);
});