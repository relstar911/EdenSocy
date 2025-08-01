# Deployment Guide

## Overview

This guide covers deploying EdenSocy from development to production environments, including local setup, staging, and production deployment strategies.

## Prerequisites

### System Requirements
- **Node.js**: 18.x or higher
- **npm**: 9.x or higher
- **MongoDB**: 6.x or higher (optional for MVP)
- **Git**: Latest version
- **Docker**: 20.x or higher (for containerized deployment)

### Development Environment
- **OS**: Windows 10+, macOS 10.15+, or Linux (Ubuntu 20.04+)
- **RAM**: 8GB minimum, 16GB recommended
- **Storage**: 10GB free space
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## Local Development Setup

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/edensocy.git
cd edensocy
```

### 2. Install Dependencies
```bash
# Install all dependencies
npm install

# Verify installation
npm list --depth=0
```

### 3. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit environment variables
nano .env  # or your preferred editor
```

### 4. Environment Variables
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database (Optional for MVP)
MONGODB_URI=mongodb://localhost:27017/edensocy

# AI API Keys (Optional for MVP - uses mock data)
OPENAI_API_KEY=your_openai_key_here
ANTHROPIC_API_KEY=your_claude_key_here

# File Upload Configuration
MAX_FILE_SIZE=104857600  # 100MB
UPLOAD_DIR=./server/uploads

# Security
JWT_SECRET=your_super_secret_jwt_key_here
SESSION_SECRET=your_session_secret_here

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173

# Development Settings
DEBUG=edensocy:*
LOG_LEVEL=debug
```

### 5. Start Development Servers
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run client  # Frontend only (port 5173)
npm run server  # Backend only (port 5000)
```

### 6. Verify Installation
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/health
- WebSocket: Should connect automatically

## Docker Development Setup

### 1. Docker Compose Configuration
```yaml
# docker-compose.dev.yml
version: '3.8'
services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile.dev
      target: frontend
    ports:
      - "5173:5173"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development

  backend:
    build:
      context: .
      dockerfile: Dockerfile.dev
      target: backend
    ports:
      - "5000:5000"
    volumes:
      - .:/app
      - /app/node_modules
      - ./server/uploads:/app/server/uploads
    environment:
      - NODE_ENV=development
      - MONGODB_URI=mongodb://mongodb:27017/edensocy
    depends_on:
      - mongodb

  mongodb:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
    environment:
      - MONGO_INITDB_DATABASE=edensocy

volumes:
  mongodb_data:
```

### 2. Development Dockerfile
```dockerfile
# Dockerfile.dev
FROM node:18-alpine as base
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Frontend development
FROM base as frontend
COPY . .
EXPOSE 5173
CMD ["npm", "run", "client"]

# Backend development
FROM base as backend
COPY . .
EXPOSE 5000
CMD ["npm", "run", "server"]
```

### 3. Start Docker Environment
```bash
# Build and start all services
docker-compose -f docker-compose.dev.yml up --build

# Start in background
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose -f docker-compose.dev.yml logs -f

# Stop services
docker-compose -f docker-compose.dev.yml down
```

## Production Deployment

### 1. Build Optimization
```bash
# Install production dependencies only
npm ci --only=production

# Build frontend for production
npm run build

# Verify build
npm run preview
```

### 2. Production Environment Variables
```env
# Production .env
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/edensocy

# AI Services
OPENAI_API_KEY=prod_openai_key
ANTHROPIC_API_KEY=prod_claude_key

# Security (Generate strong secrets)
JWT_SECRET=super_secure_jwt_secret_256_chars
SESSION_SECRET=super_secure_session_secret_256_chars

# File Storage
UPLOAD_DIR=/app/uploads
MAX_FILE_SIZE=104857600

# CORS
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# Monitoring
LOG_LEVEL=info
SENTRY_DSN=your_sentry_dsn_here
```

### 3. Production Dockerfile
```dockerfile
# Dockerfile
FROM node:18-alpine as builder

# Build frontend
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production image
FROM node:18-alpine as production
WORKDIR /app

# Install production dependencies
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy built application
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server ./server
COPY --from=builder /app/package.json ./

# Create uploads directory
RUN mkdir -p /app/uploads

# Security: Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S edensocy -u 1001
RUN chown -R edensocy:nodejs /app
USER edensocy

EXPOSE 5000
CMD ["node", "server/index.js"]
```

### 4. Docker Compose Production
```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=${MONGODB_URI}
      - JWT_SECRET=${JWT_SECRET}
      - SESSION_SECRET=${SESSION_SECRET}
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
    volumes:
      - uploads:/app/uploads
    restart: unless-stopped
    depends_on:
      - mongodb
      - redis

  mongodb:
    image: mongo:6
    volumes:
      - mongodb_data:/data/db
    environment:
      - MONGO_INITDB_ROOT_USERNAME=${MONGO_ROOT_USERNAME}
      - MONGO_INITDB_ROOT_PASSWORD=${MONGO_ROOT_PASSWORD}
      - MONGO_INITDB_DATABASE=edensocy
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - app
    restart: unless-stopped

volumes:
  mongodb_data:
  redis_data:
  uploads:
```

## Cloud Deployment Options

### 1. Vercel (Frontend) + Railway (Backend)
```bash
# Frontend deployment to Vercel
npm install -g vercel
vercel --prod

# Backend deployment to Railway
# Connect GitHub repository to Railway
# Set environment variables in Railway dashboard
```

### 2. AWS Deployment
```yaml
# docker-compose.aws.yml
version: '3.8'
services:
  app:
    image: your-ecr-repo/edensocy:latest
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=${MONGODB_URI}
      - AWS_REGION=${AWS_REGION}
      - S3_BUCKET=${S3_BUCKET}
    deploy:
      replicas: 3
      update_config:
        parallelism: 1
        delay: 10s
      restart_policy:
        condition: on-failure
```

### 3. DigitalOcean App Platform
```yaml
# .do/app.yaml
name: edensocy
services:
- name: web
  source_dir: /
  github:
    repo: yourusername/edensocy
    branch: main
  run_command: node server/index.js
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
  envs:
  - key: NODE_ENV
    value: production
  - key: MONGODB_URI
    value: ${MONGODB_URI}
  - key: JWT_SECRET
    value: ${JWT_SECRET}
```

## Nginx Configuration

### 1. Basic Nginx Config
```nginx
# nginx.conf
events {
    worker_connections 1024;
}

http {
    upstream app {
        server app:5000;
    }

    server {
        listen 80;
        server_name yourdomain.com www.yourdomain.com;

        # Redirect HTTP to HTTPS
        return 301 https://$server_name$request_uri;
    }

    server {
        listen 443 ssl http2;
        server_name yourdomain.com www.yourdomain.com;

        ssl_certificate /etc/nginx/ssl/cert.pem;
        ssl_certificate_key /etc/nginx/ssl/key.pem;

        # Security headers
        add_header X-Frame-Options DENY;
        add_header X-Content-Type-Options nosniff;
        add_header X-XSS-Protection "1; mode=block";

        # Serve static files
        location /static/ {
            alias /app/dist/;
            expires 1y;
            add_header Cache-Control "public, immutable";
        }

        # API routes
        location /api/ {
            proxy_pass http://app;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
        }

        # WebSocket support
        location /socket.io/ {
            proxy_pass http://app;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Frontend routes
        location / {
            proxy_pass http://app;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
}
```

## CI/CD Pipeline

### 1. GitHub Actions Workflow
```yaml
# .github/workflows/deploy.yml
name: Deploy EdenSocy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Build Docker image
        run: docker build -t edensocy:latest .
      
      - name: Deploy to production
        run: |
          # Add your deployment commands here
          echo "Deploying to production..."
```

### 2. Environment-specific Deployments
```bash
# Deploy to staging
git push origin develop

# Deploy to production
git push origin main

# Rollback deployment
git revert HEAD
git push origin main
```

## Monitoring and Maintenance

### 1. Health Checks
```javascript
// server/routes/health.js
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.env.npm_package_version
  });
});
```

### 2. Logging Configuration
```javascript
// server/utils/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});
```

### 3. Database Backup
```bash
# MongoDB backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="$MONGODB_URI" --out="/backups/edensocy_$DATE"
tar -czf "/backups/edensocy_$DATE.tar.gz" "/backups/edensocy_$DATE"
rm -rf "/backups/edensocy_$DATE"

# Keep only last 7 days of backups
find /backups -name "edensocy_*.tar.gz" -mtime +7 -delete
```

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Find process using port
   lsof -i :5000
   # Kill process
   kill -9 <PID>
   ```

2. **MongoDB Connection Issues**
   ```bash
   # Check MongoDB status
   systemctl status mongod
   # Restart MongoDB
   systemctl restart mongod
   ```

3. **Build Failures**
   ```bash
   # Clear npm cache
   npm cache clean --force
   # Delete node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Memory Issues**
   ```bash
   # Increase Node.js memory limit
   export NODE_OPTIONS="--max-old-space-size=4096"
   npm run build
   ```

### Performance Optimization

1. **Enable Gzip Compression**
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

2. **Database Indexing**
   ```javascript
   // Create indexes for better query performance
   db.boards.createIndex({ "ownerId": 1 });
   db.boards.createIndex({ "createdAt": -1 });
   db.nodes.createIndex({ "boardId": 1 });
   ```

3. **Caching Strategy**
   ```javascript
   const redis = require('redis');
   const client = redis.createClient(process.env.REDIS_URL);
   
   // Cache frequently accessed data
   app.get('/api/boards/:id', async (req, res) => {
     const cached = await client.get(`board:${req.params.id}`);
     if (cached) return res.json(JSON.parse(cached));
     
     const board = await Board.findById(req.params.id);
     await client.setex(`board:${req.params.id}`, 300, JSON.stringify(board));
     res.json(board);
   });
   ```

This deployment guide provides comprehensive instructions for setting up EdenSocy in various environments, from local development to production deployment with monitoring and maintenance considerations.
