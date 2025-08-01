# Technical Architecture Documentation

## System Overview

EdenSocy follows a modern full-stack architecture with clear separation of concerns, optimized for performance and scalability.

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   AI Services   │
│   React + TS    │◄──►│   Node.js       │◄──►│   OpenAI/Claude │
│   Vite + Tailwind│    │   Express       │    │   Custom Models │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Browser       │    │   Database      │    │   File Storage  │
│   Canvas API    │    │   MongoDB       │    │   Local/S3      │
│   WebSockets    │    │   Redis Cache   │    │   CDN           │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Frontend Architecture

### Component Hierarchy
```
App
├── Router
│   ├── HomePage
│   ├── OnboardingPage
│   └── CanvasPage
│       ├── CanvasToolbar
│       ├── CanvasSidebar
│       │   ├── FileUpload
│       │   └── NodeList
│       ├── CanvasArea
│       │   ├── CanvasNode[]
│       │   └── ConnectionLine[]
│       ├── PromptModal
│       ├── CustomInstructionsManager
│       └── DeepFileAnalysis
```

### State Management
- **Global State**: React Context with useReducer
- **Local State**: useState for component-specific data
- **Derived State**: useMemo for computed values
- **Side Effects**: useEffect with proper cleanup

### Performance Optimizations
- **Memoization**: React.memo for expensive components
- **Callback Optimization**: useCallback for event handlers
- **Hardware Acceleration**: CSS transforms with will-change
- **Virtual Rendering**: Planned for large datasets

## Backend Architecture

### API Structure
```
/api
├── /auth          # Authentication endpoints
├── /boards        # Board CRUD operations
├── /nodes         # Node management
├── /connections   # Relationship management
├── /files         # File upload/download
├── /ai            # AI processing endpoints
└── /collaboration # Real-time features
```

### Data Flow
1. **Client Request** → Express Router
2. **Middleware** → Authentication, Validation, Rate Limiting
3. **Controller** → Business Logic
4. **Service Layer** → Data Processing
5. **Database** → MongoDB/Redis
6. **Response** → JSON API Response

### Real-time Communication
- **WebSocket Server**: Socket.io for live collaboration
- **Event Broadcasting**: Room-based message distribution
- **Conflict Resolution**: Operational Transform (planned)

## Data Models

### Core Entities
```typescript
// Board - Top-level container
interface Board {
  id: string
  name: string
  description?: string
  nodes: Node[]
  connections: Connection[]
  settings: BoardSettings
  collaborators: string[]
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}

// Node - Content container
interface Node {
  id: string
  type: NodeType
  title: string
  content: string
  x: number
  y: number
  width?: number
  height?: number
  metadata?: NodeMetadata
  createdAt: Date
  updatedAt: Date
}

// Connection - Relationship between nodes
interface Connection {
  id: string
  from: string
  to: string
  type: ConnectionType
  label?: string
  style?: ConnectionStyle
}
```

### Database Schema (MongoDB)
```javascript
// Boards Collection
{
  _id: ObjectId,
  name: String,
  description: String,
  ownerId: ObjectId,
  nodes: [NodeSchema],
  connections: [ConnectionSchema],
  settings: {
    backgroundColor: String,
    gridEnabled: Boolean,
    snapToGrid: Boolean,
    gridSize: Number
  },
  collaborators: [ObjectId],
  isPublic: Boolean,
  createdAt: Date,
  updatedAt: Date
}

// Users Collection (Planned)
{
  _id: ObjectId,
  email: String,
  name: String,
  avatar: String,
  subscription: String,
  preferences: Object,
  createdAt: Date
}
```

## AI Integration Architecture

### Processing Pipeline
```
Input → Preprocessing → AI Analysis → Post-processing → Storage
  │         │              │             │            │
  ▼         ▼              ▼             ▼            ▼
File    Format        OpenAI/Claude   Structured    Database
Upload  Conversion    API Calls       Results       Update
```

### AI Services
1. **Custom Instructions Manager**
   - Template-based prompt engineering
   - Context-aware instruction generation
   - User personalization

2. **Deep File Analysis**
   - Multi-modal content processing
   - OCR for images and PDFs
   - Audio transcription
   - Semantic analysis

3. **Contextual AI Assistant**
   - Canvas-aware content generation
   - Relationship-based suggestions
   - Dynamic prompt construction

### AI Data Flow
```typescript
interface AIRequest {
  type: 'analysis' | 'generation' | 'suggestion'
  content: string | File
  context: CanvasContext
  instructions: CustomInstruction
}

interface AIResponse {
  result: string | AnalysisResult
  confidence: number
  metadata: AIMetadata
  suggestions?: string[]
}
```

## Security Architecture

### Authentication & Authorization
- **JWT Tokens**: Stateless authentication
- **Refresh Tokens**: Secure token renewal
- **Role-Based Access**: User, Admin, Enterprise roles
- **Resource Permissions**: Board-level access control

### Data Protection
- **Input Validation**: Joi/Zod schema validation
- **SQL Injection**: Parameterized queries
- **XSS Prevention**: Content sanitization
- **CSRF Protection**: Token-based validation

### File Security
- **Type Validation**: MIME type checking
- **Size Limits**: Configurable upload limits
- **Virus Scanning**: Planned integration
- **Secure Storage**: Encrypted at rest

## Performance Architecture

### Frontend Performance
- **Code Splitting**: Route-based lazy loading
- **Bundle Optimization**: Tree shaking, minification
- **Caching Strategy**: Browser cache, service workers
- **Image Optimization**: WebP, lazy loading

### Backend Performance
- **Database Indexing**: Optimized queries
- **Caching Layer**: Redis for frequent data
- **Connection Pooling**: Efficient database connections
- **Rate Limiting**: API abuse prevention

### Canvas Performance
- **Virtual Rendering**: Only visible nodes rendered
- **Efficient Updates**: Minimal DOM manipulation
- **Hardware Acceleration**: GPU-powered transforms
- **Memory Management**: Proper cleanup and GC

## Scalability Considerations

### Horizontal Scaling
- **Microservices**: Service decomposition (planned)
- **Load Balancing**: Multiple server instances
- **Database Sharding**: Data distribution
- **CDN Integration**: Global content delivery

### Vertical Scaling
- **Resource Optimization**: CPU and memory efficiency
- **Database Optimization**: Query performance
- **Caching Strategy**: Multi-level caching
- **Background Processing**: Queue-based tasks

## Monitoring & Observability

### Logging Strategy
- **Structured Logging**: JSON format with correlation IDs
- **Log Levels**: Error, Warn, Info, Debug
- **Centralized Logging**: ELK stack or similar
- **Performance Metrics**: Response times, throughput

### Error Handling
- **Global Error Boundary**: React error catching
- **API Error Handling**: Consistent error responses
- **User Feedback**: Meaningful error messages
- **Error Tracking**: Sentry or similar service

### Health Monitoring
- **Health Checks**: API endpoint monitoring
- **Database Monitoring**: Connection and query metrics
- **Real-time Alerts**: Critical issue notifications
- **Performance Dashboards**: System metrics visualization

## Deployment Architecture

### Development Environment
- **Local Development**: Docker Compose setup
- **Hot Reloading**: Vite dev server
- **Database**: Local MongoDB instance
- **Environment Variables**: .env configuration

### Production Environment
- **Container Orchestration**: Docker + Kubernetes
- **Reverse Proxy**: Nginx for load balancing
- **SSL Termination**: Let's Encrypt certificates
- **Database**: MongoDB Atlas or self-hosted cluster

### CI/CD Pipeline
```yaml
# Planned GitHub Actions workflow
name: Deploy EdenSocy
on: [push, pull_request]
jobs:
  test:
    - Lint TypeScript
    - Run unit tests
    - Run integration tests
  build:
    - Build frontend
    - Build backend
    - Create Docker images
  deploy:
    - Deploy to staging
    - Run E2E tests
    - Deploy to production
```

## Technology Stack Details

### Frontend Dependencies
```json
{
  "react": "^18.2.0",           // UI framework
  "typescript": "^5.0.2",       // Type safety
  "vite": "^4.3.2",            // Build tool
  "tailwindcss": "^3.2.7",     // Styling
  "lucide-react": "^0.263.1",  // Icons
  "react-router-dom": "^6.8.1", // Routing
  "react-hot-toast": "^2.4.0", // Notifications
  "react-dropzone": "^14.2.3"  // File uploads
}
```

### Backend Dependencies
```json
{
  "express": "^4.18.2",        // Web framework
  "socket.io": "^4.6.1",       // Real-time communication
  "mongoose": "^7.0.3",        // MongoDB ODM
  "multer": "^1.4.5-lts.1",    // File upload handling
  "cors": "^2.8.5",            // Cross-origin requests
  "dotenv": "^16.0.3",         // Environment variables
  "uuid": "^9.0.0"             // Unique identifiers
}
```

### Development Tools
```json
{
  "eslint": "^8.38.0",         // Code linting
  "prettier": "^2.8.7",        // Code formatting
  "nodemon": "^2.0.22",        // Development server
  "concurrently": "^7.6.0"     // Parallel script execution
}
```

This architecture provides a solid foundation for scaling EdenSocy from MVP to enterprise-grade application while maintaining performance, security, and developer experience.
