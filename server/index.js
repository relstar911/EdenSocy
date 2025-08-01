const express = require('express')
const cors = require('cors')
const http = require('http')
const socketIo = require('socket.io')
const mongoose = require('mongoose')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
require('dotenv').config()

const app = express()
const server = http.createServer(app)
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
})

// Middleware
app.use(cors())
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ extended: true, limit: '50mb' }))

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Serve uploaded files
app.use('/uploads', express.static(uploadsDir))

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir)
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
  }
})

const upload = multer({ 
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp|mp4|mov|avi|mkv|mp3|wav|m4a|ogg|pdf|txt|md/
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
    const mimetype = allowedTypes.test(file.mimetype)
    
    if (mimetype && extname) {
      return cb(null, true)
    } else {
      cb(new Error('Unsupported file type'))
    }
  }
})

// MongoDB connection (optional - for demo, we'll use in-memory storage)
const connectDB = async () => {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI)
      console.log('MongoDB connected')
    } else {
      console.log('No MongoDB URI provided, using in-memory storage')
    }
  } catch (error) {
    console.error('MongoDB connection error:', error)
  }
}

// In-memory storage for demo
let boards = new Map()
let nodes = new Map()
let connections = new Map()

// Board Schema (for reference)
const boardSchema = {
  id: String,
  name: String,
  description: String,
  nodes: Array,
  connections: Array,
  settings: Object,
  collaborators: Array,
  isPublic: Boolean,
  createdAt: Date,
  updatedAt: Date
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// Get all boards
app.get('/api/boards', (req, res) => {
  const boardList = Array.from(boards.values())
  res.json(boardList)
})

// Get specific board
app.get('/api/boards/:id', (req, res) => {
  const board = boards.get(req.params.id)
  if (!board) {
    return res.status(404).json({ error: 'Board not found' })
  }
  res.json(board)
})

// Create new board
app.post('/api/boards', (req, res) => {
  const { name, description } = req.body
  const boardId = 'board_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  
  const newBoard = {
    id: boardId,
    name: name || 'Untitled Board',
    description: description || '',
    nodes: [],
    connections: [],
    settings: {
      backgroundColor: '#ffffff',
      gridEnabled: true,
      snapToGrid: false,
      gridSize: 20
    },
    collaborators: [],
    isPublic: false,
    createdAt: new Date(),
    updatedAt: new Date()
  }
  
  boards.set(boardId, newBoard)
  res.status(201).json(newBoard)
})

// Update board
app.put('/api/boards/:id', (req, res) => {
  const board = boards.get(req.params.id)
  if (!board) {
    return res.status(404).json({ error: 'Board not found' })
  }
  
  const updatedBoard = {
    ...board,
    ...req.body,
    updatedAt: new Date()
  }
  
  boards.set(req.params.id, updatedBoard)
  
  // Broadcast update to all connected clients
  io.emit('boardUpdated', updatedBoard)
  
  res.json(updatedBoard)
})

// Delete board
app.delete('/api/boards/:id', (req, res) => {
  if (!boards.has(req.params.id)) {
    return res.status(404).json({ error: 'Board not found' })
  }
  
  boards.delete(req.params.id)
  res.status(204).send()
})

// File upload endpoint
app.post('/api/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }
    
    const fileInfo = {
      id: 'file_' + Date.now(),
      originalName: req.file.originalname,
      filename: req.file.filename,
      mimetype: req.file.mimetype,
      size: req.file.size,
      url: `/uploads/${req.file.filename}`,
      uploadedAt: new Date()
    }
    
    // In a real app, you would save this to database
    // and potentially process the file (extract text, generate thumbnails, etc.)
    
    res.json(fileInfo)
  } catch (error) {
    console.error('Upload error:', error)
    res.status(500).json({ error: 'Upload failed' })
  }
})

// AI Analysis endpoint (mock)
app.post('/api/analyze', (req, res) => {
  const { content, type } = req.body
  
  // Simulate AI processing delay
  setTimeout(() => {
    const mockAnalysis = {
      summary: `This ${type} content discusses key concepts related to knowledge management and visual organization.`,
      keyPoints: [
        'Visual organization improves comprehension',
        'AI can enhance content analysis',
        'Connections between ideas are crucial'
      ],
      tags: ['knowledge-management', 'visual-thinking', 'ai-analysis'],
      sentiment: 'positive',
      topics: ['productivity', 'learning', 'technology'],
      confidence: 0.85
    }
    
    res.json(mockAnalysis)
  }, 1000)
})

// AI Prompt endpoint (mock)
app.post('/api/prompt', (req, res) => {
  const { prompt, context, type } = req.body
  
  // Simulate AI processing
  setTimeout(() => {
    const mockResponse = {
      content: `Based on your prompt "${prompt}" and the context of ${context?.length || 0} nodes, here's a generated response that would normally come from an AI model like GPT-4. This is a mock response for demonstration purposes.`,
      tokens: 150,
      model: 'mock-gpt-4',
      timestamp: new Date()
    }
    
    res.json(mockResponse)
  }, 2000)
})

// WebSocket handling for real-time collaboration
io.on('connection', (socket) => {
  console.log('User connected:', socket.id)
  
  socket.on('joinBoard', (boardId) => {
    socket.join(boardId)
    console.log(`User ${socket.id} joined board ${boardId}`)
  })
  
  socket.on('leaveBoard', (boardId) => {
    socket.leave(boardId)
    console.log(`User ${socket.id} left board ${boardId}`)
  })
  
  socket.on('boardUpdate', (data) => {
    // Broadcast update to all users in the same board
    socket.to(data.boardId).emit('boardUpdated', data)
  })
  
  socket.on('nodeUpdate', (data) => {
    socket.to(data.boardId).emit('nodeUpdated', data)
  })
  
  socket.on('connectionUpdate', (data) => {
    socket.to(data.boardId).emit('connectionUpdated', data)
  })
  
  socket.on('cursorMove', (data) => {
    socket.to(data.boardId).emit('cursorMoved', {
      userId: socket.id,
      ...data
    })
  })
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id)
  })
})

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error)
  
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large' })
    }
  }
  
  res.status(500).json({ error: 'Internal server error' })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Start server
const PORT = process.env.PORT || 5000

const startServer = async () => {
  await connectDB()
  
  server.listen(PORT, () => {
    console.log(`🌱 EdenSocy server running on port ${PORT}`)
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`)
    console.log(`🔗 WebSocket ready for real-time collaboration`)
  })
}

startServer().catch(console.error)
