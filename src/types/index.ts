export interface Node {
  id: string
  type: 'video' | 'audio' | 'pdf' | 'image' | 'ai-summary' | 'text'
  title: string
  content: string
  x: number
  y: number
  width?: number
  height?: number
  metadata?: {
    url?: string
    duration?: number
    fileSize?: number
    mimeType?: string
    tags?: string[]
    summary?: string
    keyPoints?: string[]
    timestamp?: string
    analysisResult?: any
    lastAnalyzed?: Date
  }
  connections?: string[] // Array of connected node IDs
  createdAt: Date
  updatedAt: Date
}

export interface Connection {
  id: string
  from: string // Node ID
  to: string // Node ID
  type: 'relation' | 'flow' | 'reference'
  label?: string
  style?: {
    color?: string
    width?: number
    dashArray?: string
  }
}

export interface Board {
  id: string
  name: string
  description?: string
  nodes: Node[]
  connections: Connection[]
  settings: {
    backgroundColor: string
    gridEnabled: boolean
    snapToGrid: boolean
    gridSize: number
  }
  collaborators: string[]
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  plan: 'free' | 'pro' | 'business'
  credits: number
  boards: string[]
}

export interface AIAnalysis {
  summary: string
  keyPoints: string[]
  tags: string[]
  sentiment?: 'positive' | 'neutral' | 'negative'
  topics: string[]
  entities?: string[]
  confidence: number
}

export interface UploadProgress {
  fileId: string
  fileName: string
  progress: number
  status: 'uploading' | 'processing' | 'analyzing' | 'complete' | 'error'
  error?: string
}

export interface CanvasViewport {
  x: number
  y: number
  zoom: number
}

export interface ToolbarAction {
  id: string
  label: string
  icon: string
  shortcut?: string
  action: () => void
  disabled?: boolean
}

export interface SidebarTab {
  id: string
  label: string
  icon: string
  component: React.ComponentType
}

export interface PromptRequest {
  prompt: string
  context: Node[]
  type: 'article' | 'tweet' | 'script' | 'summary' | 'custom'
}

export interface PromptResponse {
  content: string
  tokens: number
  model: string
  timestamp: Date
}
