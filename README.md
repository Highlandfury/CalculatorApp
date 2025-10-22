# Calculator App - Microservices Architecture

A feature-rich calculator application built using microservices architecture with React frontend and multiple backend services.

## 🏗️ Architecture

This calculator application is built using a microservices architecture with the following services:

### Services Overview

1. **API Gateway** (Node.js/Express) - Port 12000
   - Routes requests to appropriate microservices
   - Handles CORS and rate limiting
   - Provides unified API endpoint

2. **Basic Operations Service** (Python/Flask) - Port 5000
   - Addition, subtraction, multiplication, division
   - Percentage and modulo operations
   - Input validation and error handling

3. **Scientific Operations Service** (Python/Flask) - Port 5001
   - Trigonometric functions (sin, cos, tan)
   - Logarithmic functions (log, ln)
   - Power, square root, factorial, exponential
   - Support for both radians and degrees

4. **History Service** (Node.js/Express + MongoDB) - Port 3001
   - Stores calculation history with persistence
   - Provides calculation statistics
   - Session-based history management

5. **Frontend Service** (React + Nginx) - Port 12001
   - Modern React-based calculator interface
   - Basic and Scientific calculator modes
   - Real-time calculation history
   - Responsive design with animations

6. **MongoDB Database**
   - Persistent storage for calculation history
   - Indexed for optimal query performance

## 🚀 Features

### Calculator Features
- **Basic Operations**: Addition, subtraction, multiplication, division, percentage, modulo
- **Scientific Operations**: Trigonometric functions, logarithms, power, square root, factorial, exponential
- **Dual Mode**: Switch between Basic and Scientific calculator modes
- **Angle Modes**: Support for both radians and degrees in trigonometric functions
- **History Management**: Persistent calculation history with detailed information
- **Keyboard Support**: Full keyboard navigation and input
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Real-time Updates**: Live calculation results and history updates

### Technical Features
- **Microservices Architecture**: Scalable and maintainable service-oriented design
- **Docker Containerization**: Easy deployment and development setup
- **API Gateway Pattern**: Centralized request routing and management
- **Database Persistence**: MongoDB for reliable data storage
- **Rate Limiting**: Protection against abuse and overload
- **Health Checks**: Service monitoring and status reporting
- **CORS Support**: Cross-origin resource sharing for web clients
- **Responsive Design**: Mobile-friendly user interface
- **Security Headers**: Enhanced security with proper HTTP headers

## 🛠️ Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

### Using Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CalculatorApp
   ```

2. **Start all services**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:12001
   - API Gateway: http://localhost:12000
   - API Documentation: http://localhost:12000/api

### Local Development

1. **Start MongoDB**
   ```bash
   docker run -d -p 27017:27017 --name calculator-mongodb \
     -e MONGO_INITDB_ROOT_USERNAME=admin \
     -e MONGO_INITDB_ROOT_PASSWORD=password123 \
     mongo:5.0
   ```

2. **Start Backend Services**
   ```bash
   # API Gateway
   cd services/api-gateway
   npm install && npm start

   # Basic Operations Service
   cd services/basic-operations
   pip install -r requirements.txt && python app.py

   # Scientific Operations Service
   cd services/scientific-operations
   pip install -r requirements.txt && python app.py

   # History Service
   cd services/history-service
   npm install && npm start
   ```

3. **Start Frontend**
   ```bash
   cd services/frontend
   npm install && npm start
   ```

## 📡 API Documentation

### API Gateway Endpoints

#### Health Check
```
GET /health
```

#### Basic Operations
```
POST /api/basic/add          - {"a": number, "b": number}
POST /api/basic/subtract     - {"a": number, "b": number}
POST /api/basic/multiply     - {"a": number, "b": number}
POST /api/basic/divide       - {"a": number, "b": number}
POST /api/basic/percentage   - {"value": number, "percentage": number}
POST /api/basic/modulo       - {"a": number, "b": number}
```

#### Scientific Operations
```
POST /api/scientific/sin        - {"value": number, "mode": "radians|degrees"}
POST /api/scientific/cos        - {"value": number, "mode": "radians|degrees"}
POST /api/scientific/tan        - {"value": number, "mode": "radians|degrees"}
POST /api/scientific/log        - {"value": number, "base": number}
POST /api/scientific/ln         - {"value": number}
POST /api/scientific/sqrt       - {"value": number}
POST /api/scientific/power      - {"base": number, "exponent": number}
POST /api/scientific/factorial  - {"value": integer}
POST /api/scientific/exp        - {"value": number}
```

#### History Management
```
GET    /api/history                    - Get calculation history
POST   /api/history                    - Save calculation
DELETE /api/history                    - Clear all history
DELETE /api/history/:id                - Delete specific calculation
GET    /api/history/stats/summary      - Get calculation statistics
```

## 🏗️ Project Structure

```
CalculatorApp/
├── docker-compose.yml              # Multi-service orchestration
├── services/
│   ├── api-gateway/                 # API Gateway service
│   │   ├── server.js
│   │   ├── package.json
│   │   └── Dockerfile
│   ├── basic-operations/            # Basic math operations
│   │   ├── app.py
│   │   ├── requirements.txt
│   │   └── Dockerfile
│   ├── scientific-operations/       # Scientific calculations
│   │   ├── app.py
│   │   ├── requirements.txt
│   │   └── Dockerfile
│   ├── history-service/             # History management
│   │   ├── server.js
│   │   ├── package.json
│   │   └── Dockerfile
│   └── frontend/                    # React frontend
│       ├── src/
│       │   ├── components/
│       │   ├── hooks/
│       │   ├── services/
│       │   └── utils/
│       ├── package.json
│       ├── Dockerfile
│       └── nginx.conf
└── README.md
```

## 🔧 Configuration

### Environment Variables

#### API Gateway
- `NODE_ENV`: Environment mode (development/production)
- `BASIC_OPS_SERVICE_URL`: Basic operations service URL
- `SCIENTIFIC_OPS_SERVICE_URL`: Scientific operations service URL
- `HISTORY_SERVICE_URL`: History service URL

#### History Service
- `NODE_ENV`: Environment mode
- `MONGODB_URI`: MongoDB connection string

#### Frontend
- `REACT_APP_API_GATEWAY_URL`: API Gateway URL

### Docker Compose Configuration

The `docker-compose.yml` file configures all services with proper networking, dependencies, and environment variables. Services communicate through a dedicated Docker network.

## 🧪 Testing

### Manual Testing
1. Start all services using Docker Compose
2. Access the frontend at http://localhost:12001
3. Test basic operations (addition, subtraction, etc.)
4. Switch to scientific mode and test advanced functions
5. Verify history functionality
6. Test keyboard shortcuts

### API Testing
Use tools like Postman or curl to test individual service endpoints:

```bash
# Test basic addition
curl -X POST http://localhost:12000/api/basic/add \
  -H "Content-Type: application/json" \
  -d '{"a": 5, "b": 3}'

# Test scientific function
curl -X POST http://localhost:12000/api/scientific/sin \
  -H "Content-Type: application/json" \
  -d '{"value": 1.57, "mode": "radians"}'
```

## 🚀 Deployment

### Production Deployment
1. Update environment variables for production
2. Configure proper MongoDB credentials
3. Set up reverse proxy (nginx/Apache) for the frontend
4. Use Docker Compose or Kubernetes for orchestration
5. Implement monitoring and logging

### Scaling Considerations
- Each service can be scaled independently
- Use load balancers for high-traffic scenarios
- Consider database replication for the history service
- Implement caching for frequently used calculations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔍 Troubleshooting

### Common Issues

1. **Services not starting**: Check Docker daemon and port availability
2. **Database connection errors**: Verify MongoDB is running and accessible
3. **CORS errors**: Ensure API Gateway CORS configuration is correct
4. **Frontend not loading**: Check if all backend services are healthy

### Health Checks
- API Gateway: http://localhost:12000/health
- Frontend: http://localhost:12001/health
- Individual services have their own health endpoints

### Logs
View service logs using Docker Compose:
```bash
docker-compose logs [service-name]
```