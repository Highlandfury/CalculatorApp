const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const Joi = require('joi');

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/calculator';

// Middleware
app.use(helmet());
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // limit each IP to 500 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// MongoDB connection
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB');
})
.catch((error) => {
  console.error('MongoDB connection error:', error);
  process.exit(1);
});

// Calculation Schema
const calculationSchema = new mongoose.Schema({
  operation: {
    type: String,
    required: true,
    trim: true
  },
  operands: {
    type: [mongoose.Schema.Types.Mixed],
    required: true
  },
  result: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  expression: {
    type: String,
    required: true,
    trim: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  sessionId: {
    type: String,
    default: 'default'
  }
}, {
  timestamps: true
});

// Add indexes for better query performance
calculationSchema.index({ timestamp: -1 });
calculationSchema.index({ sessionId: 1, timestamp: -1 });

const Calculation = mongoose.model('Calculation', calculationSchema);

// Validation schemas
const calculationValidation = Joi.object({
  operation: Joi.string().required().trim(),
  operands: Joi.array().items(Joi.alternatives().try(Joi.number(), Joi.string())).required(),
  result: Joi.alternatives().try(Joi.number(), Joi.string()).required(),
  expression: Joi.string().required().trim(),
  sessionId: Joi.string().optional().default('default')
});

// Health check
app.get('/health', async (req, res) => {
  try {
    // Check database connection
    const dbState = mongoose.connection.readyState;
    const dbStatus = dbState === 1 ? 'connected' : 'disconnected';
    
    res.json({
      status: 'healthy',
      service: 'history-service',
      version: '1.0.0',
      database: dbStatus,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: error.message
    });
  }
});

// Get calculation history
app.get('/', async (req, res) => {
  try {
    const { sessionId = 'default', limit = 50, offset = 0 } = req.query;
    
    const calculations = await Calculation
      .find({ sessionId })
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(offset))
      .lean();
    
    const total = await Calculation.countDocuments({ sessionId });
    
    res.json({
      calculations,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: (parseInt(offset) + parseInt(limit)) < total
      }
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ error: 'Failed to retrieve calculation history' });
  }
});

// Save calculation to history
app.post('/', async (req, res) => {
  try {
    const { error, value } = calculationValidation.validate(req.body);
    
    if (error) {
      return res.status(400).json({ 
        error: 'Validation error', 
        details: error.details.map(d => d.message) 
      });
    }
    
    const calculation = new Calculation(value);
    await calculation.save();
    
    res.status(201).json({
      message: 'Calculation saved successfully',
      calculation: calculation.toObject()
    });
  } catch (error) {
    console.error('Save calculation error:', error);
    res.status(500).json({ error: 'Failed to save calculation' });
  }
});

// Get specific calculation by ID
app.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid calculation ID' });
    }
    
    const calculation = await Calculation.findById(id).lean();
    
    if (!calculation) {
      return res.status(404).json({ error: 'Calculation not found' });
    }
    
    res.json({ calculation });
  } catch (error) {
    console.error('Get calculation error:', error);
    res.status(500).json({ error: 'Failed to retrieve calculation' });
  }
});

// Delete specific calculation
app.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid calculation ID' });
    }
    
    const result = await Calculation.findByIdAndDelete(id);
    
    if (!result) {
      return res.status(404).json({ error: 'Calculation not found' });
    }
    
    res.json({ message: 'Calculation deleted successfully' });
  } catch (error) {
    console.error('Delete calculation error:', error);
    res.status(500).json({ error: 'Failed to delete calculation' });
  }
});

// Clear all history for a session
app.delete('/', async (req, res) => {
  try {
    const { sessionId = 'default' } = req.query;
    
    const result = await Calculation.deleteMany({ sessionId });
    
    res.json({ 
      message: 'History cleared successfully',
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Clear history error:', error);
    res.status(500).json({ error: 'Failed to clear history' });
  }
});

// Get calculation statistics
app.get('/stats/summary', async (req, res) => {
  try {
    const { sessionId = 'default' } = req.query;
    
    const stats = await Calculation.aggregate([
      { $match: { sessionId } },
      {
        $group: {
          _id: '$operation',
          count: { $sum: 1 },
          lastUsed: { $max: '$timestamp' }
        }
      },
      { $sort: { count: -1 } }
    ]);
    
    const totalCalculations = await Calculation.countDocuments({ sessionId });
    
    res.json({
      totalCalculations,
      operationStats: stats,
      sessionId
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to retrieve statistics' });
  }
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

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully');
  await mongoose.connection.close();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT received, shutting down gracefully');
  await mongoose.connection.close();
  process.exit(0);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`History Service running on port ${PORT}`);
  console.log(`MongoDB URI: ${MONGODB_URI}`);
});