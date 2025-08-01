# API Documentation

## Overview

EdenSocy provides a RESTful API for managing boards, nodes, connections, and AI-powered features. All endpoints return JSON responses and support real-time updates via WebSocket connections.

## Base URL
- **Development**: `http://localhost:5000/api`
- **Production**: `https://yourdomain.com/api`

## Authentication

### JWT Token Authentication
```http
Authorization: Bearer <jwt_token>
```

### API Key Authentication (Future)
```http
X-API-Key: <api_key>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": {
    // Response data
  },
  "message": "Operation completed successfully"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": {
      // Additional error details
    }
  }
}
```

## Status Codes

| Code | Description |
|------|-------------|
| 200  | OK - Request successful |
| 201  | Created - Resource created successfully |
| 400  | Bad Request - Invalid request parameters |
| 401  | Unauthorized - Authentication required |
| 403  | Forbidden - Insufficient permissions |
| 404  | Not Found - Resource not found |
| 409  | Conflict - Resource already exists |
| 422  | Unprocessable Entity - Validation errors |
| 500  | Internal Server Error - Server error |

## Endpoints

### Health Check

#### GET /health
Check API health status.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 3600,
  "memory": {
    "rss": 45678912,
    "heapTotal": 32456789,
    "heapUsed": 23456789,
    "external": 1234567
  },
  "version": "1.0.0"
}
```

### Authentication

#### POST /auth/register
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2024-01-15T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### POST /auth/login
Authenticate user and get access token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_123",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "refresh_token_here"
  }
}
```

#### POST /auth/refresh
Refresh access token using refresh token.

**Request Body:**
```json
{
  "refreshToken": "refresh_token_here"
}
```

### Boards

#### GET /boards
Get all boards for authenticated user.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search term for board names

**Response:**
```json
{
  "success": true,
  "data": {
    "boards": [
      {
        "id": "board_123",
        "name": "My Research Board",
        "description": "Research notes and ideas",
        "isPublic": false,
        "nodeCount": 15,
        "connectionCount": 8,
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T12:45:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    }
  }
}
```

#### POST /boards
Create a new board.

**Request Body:**
```json
{
  "name": "New Board",
  "description": "Board description",
  "isPublic": false,
  "settings": {
    "backgroundColor": "#f0f9ff",
    "gridEnabled": true,
    "snapToGrid": false,
    "gridSize": 20
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "board": {
      "id": "board_456",
      "name": "New Board",
      "description": "Board description",
      "isPublic": false,
      "nodes": [],
      "connections": [],
      "settings": {
        "backgroundColor": "#f0f9ff",
        "gridEnabled": true,
        "snapToGrid": false,
        "gridSize": 20
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

#### GET /boards/:id
Get specific board by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "board": {
      "id": "board_123",
      "name": "My Research Board",
      "description": "Research notes and ideas",
      "isPublic": false,
      "nodes": [
        {
          "id": "node_789",
          "type": "text",
          "title": "Research Topic",
          "content": "AI in education",
          "x": 100,
          "y": 200,
          "width": 200,
          "height": 100,
          "metadata": {
            "tags": ["research", "ai"],
            "color": "#3b82f6"
          },
          "createdAt": "2024-01-15T10:30:00.000Z",
          "updatedAt": "2024-01-15T11:15:00.000Z"
        }
      ],
      "connections": [
        {
          "id": "conn_456",
          "from": "node_789",
          "to": "node_012",
          "type": "relates_to",
          "label": "influences",
          "style": {
            "color": "#6b7280",
            "strokeWidth": 2,
            "strokeDasharray": "none"
          }
        }
      ],
      "settings": {
        "backgroundColor": "#f0f9ff",
        "gridEnabled": true,
        "snapToGrid": false,
        "gridSize": 20
      },
      "collaborators": ["user_456"],
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T12:45:00.000Z"
    }
  }
}
```

#### PUT /boards/:id
Update board information.

**Request Body:**
```json
{
  "name": "Updated Board Name",
  "description": "Updated description",
  "isPublic": true,
  "settings": {
    "backgroundColor": "#fef3c7",
    "gridEnabled": false
  }
}
```

#### DELETE /boards/:id
Delete a board and all its content.

**Response:**
```json
{
  "success": true,
  "message": "Board deleted successfully"
}
```

### Nodes

#### POST /boards/:boardId/nodes
Create a new node in a board.

**Request Body:**
```json
{
  "type": "text",
  "title": "New Idea",
  "content": "This is a new idea for the project",
  "x": 300,
  "y": 400,
  "width": 250,
  "height": 150,
  "metadata": {
    "tags": ["idea", "project"],
    "color": "#10b981",
    "priority": "high"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "node": {
      "id": "node_new123",
      "type": "text",
      "title": "New Idea",
      "content": "This is a new idea for the project",
      "x": 300,
      "y": 400,
      "width": 250,
      "height": 150,
      "metadata": {
        "tags": ["idea", "project"],
        "color": "#10b981",
        "priority": "high"
      },
      "createdAt": "2024-01-15T13:20:00.000Z",
      "updatedAt": "2024-01-15T13:20:00.000Z"
    }
  }
}
```

#### PUT /boards/:boardId/nodes/:nodeId
Update an existing node.

**Request Body:**
```json
{
  "title": "Updated Title",
  "content": "Updated content",
  "x": 350,
  "y": 450,
  "metadata": {
    "tags": ["updated", "idea"],
    "color": "#f59e0b"
  }
}
```

#### DELETE /boards/:boardId/nodes/:nodeId
Delete a node from a board.

**Response:**
```json
{
  "success": true,
  "message": "Node deleted successfully"
}
```

### Connections

#### POST /boards/:boardId/connections
Create a connection between two nodes.

**Request Body:**
```json
{
  "from": "node_123",
  "to": "node_456",
  "type": "relates_to",
  "label": "influences",
  "style": {
    "color": "#6b7280",
    "strokeWidth": 2,
    "strokeDasharray": "5,5"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "connection": {
      "id": "conn_new789",
      "from": "node_123",
      "to": "node_456",
      "type": "relates_to",
      "label": "influences",
      "style": {
        "color": "#6b7280",
        "strokeWidth": 2,
        "strokeDasharray": "5,5"
      }
    }
  }
}
```

#### PUT /boards/:boardId/connections/:connectionId
Update a connection.

**Request Body:**
```json
{
  "type": "causes",
  "label": "leads to",
  "style": {
    "color": "#ef4444",
    "strokeWidth": 3
  }
}
```

#### DELETE /boards/:boardId/connections/:connectionId
Delete a connection.

### File Upload

#### POST /files/upload
Upload files to the server.

**Request:**
- Content-Type: `multipart/form-data`
- Body: Form data with file field

**Supported File Types:**
- Images: jpg, jpeg, png, gif, webp
- Documents: pdf, doc, docx, txt, md
- Audio: mp3, wav, m4a, ogg
- Video: mp4, webm, mov, avi

**Response:**
```json
{
  "success": true,
  "data": {
    "files": [
      {
        "id": "file_123",
        "filename": "document.pdf",
        "originalName": "Research Document.pdf",
        "mimeType": "application/pdf",
        "size": 2048576,
        "url": "/uploads/file_123_document.pdf",
        "uploadedAt": "2024-01-15T14:30:00.000Z"
      }
    ]
  }
}
```

#### GET /files/:fileId
Get file information.

#### DELETE /files/:fileId
Delete an uploaded file.

### AI Features

#### POST /ai/analyze
Analyze content using AI.

**Request Body:**
```json
{
  "type": "deep_analysis",
  "content": "Text content to analyze",
  "fileId": "file_123",
  "options": {
    "includeOCR": true,
    "includeTranscription": true,
    "includeSentiment": true,
    "includeTopics": true,
    "confidenceThreshold": 0.7
  },
  "instructions": {
    "id": "custom_instruction_123",
    "prompt": "Analyze this content for key insights..."
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "analysis": {
      "id": "analysis_456",
      "type": "deep_analysis",
      "results": {
        "summary": "Key insights from the content...",
        "topics": [
          {
            "topic": "artificial intelligence",
            "confidence": 0.92,
            "keywords": ["AI", "machine learning", "neural networks"]
          }
        ],
        "sentiment": {
          "overall": "positive",
          "confidence": 0.85,
          "emotions": {
            "joy": 0.3,
            "trust": 0.4,
            "anticipation": 0.2
          }
        },
        "entities": [
          {
            "text": "OpenAI",
            "type": "organization",
            "confidence": 0.95
          }
        ],
        "ocr": {
          "text": "Extracted text from image...",
          "confidence": 0.88,
          "boundingBoxes": [
            {
              "text": "Title",
              "x": 100,
              "y": 50,
              "width": 200,
              "height": 30
            }
          ]
        },
        "transcription": {
          "text": "Transcribed audio content...",
          "confidence": 0.91,
          "timestamps": [
            {
              "text": "Hello world",
              "start": 0.5,
              "end": 1.2
            }
          ]
        }
      },
      "confidence": 0.89,
      "processingTime": 2.3,
      "createdAt": "2024-01-15T15:00:00.000Z"
    }
  }
}
```

#### POST /ai/generate
Generate content using AI.

**Request Body:**
```json
{
  "type": "content_generation",
  "prompt": "Generate ideas about sustainable energy",
  "context": {
    "boardId": "board_123",
    "nodeCount": 15,
    "recentNodes": ["node_456", "node_789"],
    "connections": ["conn_123"]
  },
  "instructions": {
    "id": "creative_catalyst",
    "temperature": 0.8,
    "maxTokens": 500
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "generation": {
      "id": "gen_789",
      "content": "Here are some innovative ideas about sustainable energy...",
      "suggestions": [
        "Solar panel efficiency improvements",
        "Wind energy storage solutions",
        "Geothermal heating systems"
      ],
      "confidence": 0.87,
      "metadata": {
        "model": "gpt-4",
        "temperature": 0.8,
        "tokensUsed": 342
      },
      "createdAt": "2024-01-15T15:05:00.000Z"
    }
  }
}
```

#### GET /ai/instructions
Get available AI instructions.

**Response:**
```json
{
  "success": true,
  "data": {
    "instructions": [
      {
        "id": "visual_synthesizer",
        "name": "Visual Knowledge Synthesizer",
        "description": "Analyzes spatial relationships and visual patterns",
        "category": "analysis",
        "isBuiltIn": true,
        "parameters": {
          "temperature": 0.7,
          "maxTokens": 1000,
          "includeContext": true
        }
      },
      {
        "id": "custom_123",
        "name": "My Custom Instruction",
        "description": "Custom instruction for specific use case",
        "category": "custom",
        "isBuiltIn": false,
        "prompt": "Custom prompt template...",
        "createdAt": "2024-01-15T10:00:00.000Z"
      }
    ]
  }
}
```

#### POST /ai/instructions
Create custom AI instruction.

**Request Body:**
```json
{
  "name": "Research Assistant",
  "description": "Helps with academic research tasks",
  "category": "research",
  "prompt": "You are a research assistant. Analyze the following content and provide insights: {content}",
  "parameters": {
    "temperature": 0.6,
    "maxTokens": 800,
    "includeContext": true
  }
}
```

### Collaboration

#### GET /boards/:boardId/collaborators
Get board collaborators.

**Response:**
```json
{
  "success": true,
  "data": {
    "collaborators": [
      {
        "id": "user_456",
        "name": "Jane Smith",
        "email": "jane@example.com",
        "role": "editor",
        "joinedAt": "2024-01-15T09:00:00.000Z",
        "lastActive": "2024-01-15T14:30:00.000Z"
      }
    ]
  }
}
```

#### POST /boards/:boardId/collaborators
Add collaborator to board.

**Request Body:**
```json
{
  "email": "newuser@example.com",
  "role": "viewer"
}
```

#### PUT /boards/:boardId/collaborators/:userId
Update collaborator role.

**Request Body:**
```json
{
  "role": "editor"
}
```

#### DELETE /boards/:boardId/collaborators/:userId
Remove collaborator from board.

## WebSocket Events

### Connection
```javascript
const socket = io('http://localhost:5000', {
  auth: {
    token: 'jwt_token_here'
  }
});
```

### Events

#### Join Board
```javascript
socket.emit('join_board', { boardId: 'board_123' });
```

#### Node Updates
```javascript
// Listen for node updates
socket.on('node_updated', (data) => {
  console.log('Node updated:', data.node);
});

// Send node update
socket.emit('update_node', {
  boardId: 'board_123',
  nodeId: 'node_456',
  changes: {
    x: 300,
    y: 400,
    title: 'Updated Title'
  }
});
```

#### Connection Updates
```javascript
// Listen for connection updates
socket.on('connection_created', (data) => {
  console.log('New connection:', data.connection);
});

// Create connection
socket.emit('create_connection', {
  boardId: 'board_123',
  from: 'node_123',
  to: 'node_456',
  type: 'relates_to'
});
```

#### User Presence
```javascript
// Listen for user presence
socket.on('user_joined', (data) => {
  console.log('User joined:', data.user);
});

socket.on('user_left', (data) => {
  console.log('User left:', data.user);
});

// Send cursor position
socket.emit('cursor_move', {
  boardId: 'board_123',
  x: 250,
  y: 300
});
```

## Rate Limiting

API endpoints are rate-limited to prevent abuse:

- **Authentication**: 5 requests per minute
- **Board Operations**: 100 requests per minute
- **File Upload**: 10 requests per minute
- **AI Features**: 20 requests per minute
- **General API**: 1000 requests per hour

Rate limit headers are included in responses:
```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642248000
```

## Error Codes

| Code | Description |
|------|-------------|
| `INVALID_REQUEST` | Request format is invalid |
| `AUTHENTICATION_REQUIRED` | Valid authentication token required |
| `INSUFFICIENT_PERMISSIONS` | User lacks required permissions |
| `RESOURCE_NOT_FOUND` | Requested resource does not exist |
| `RESOURCE_CONFLICT` | Resource already exists or conflicts |
| `VALIDATION_ERROR` | Request data validation failed |
| `RATE_LIMIT_EXCEEDED` | Too many requests |
| `FILE_TOO_LARGE` | Uploaded file exceeds size limit |
| `UNSUPPORTED_FILE_TYPE` | File type not supported |
| `AI_SERVICE_ERROR` | AI processing service error |
| `DATABASE_ERROR` | Database operation failed |
| `INTERNAL_ERROR` | Unexpected server error |

## SDK Examples

### JavaScript/Node.js
```javascript
const EdenSocyAPI = require('edensocy-sdk');

const client = new EdenSocyAPI({
  baseURL: 'https://api.edensocy.com',
  apiKey: 'your_api_key'
});

// Create a board
const board = await client.boards.create({
  name: 'My New Board',
  description: 'A board for my ideas'
});

// Add a node
const node = await client.nodes.create(board.id, {
  type: 'text',
  title: 'Important Idea',
  content: 'This is my important idea',
  x: 100,
  y: 200
});

// Analyze content
const analysis = await client.ai.analyze({
  content: 'Text to analyze',
  type: 'deep_analysis'
});
```

### Python
```python
from edensocy import EdenSocyClient

client = EdenSocyClient(
    base_url='https://api.edensocy.com',
    api_key='your_api_key'
)

# Create a board
board = client.boards.create(
    name='My New Board',
    description='A board for my ideas'
)

# Add a node
node = client.nodes.create(
    board_id=board['id'],
    type='text',
    title='Important Idea',
    content='This is my important idea',
    x=100,
    y=200
)

# Analyze content
analysis = client.ai.analyze(
    content='Text to analyze',
    type='deep_analysis'
)
```

This API documentation provides comprehensive coverage of all EdenSocy endpoints, including authentication, CRUD operations, AI features, real-time collaboration, and error handling.
