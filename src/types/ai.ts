export interface CustomInstruction {
  id: string
  name: string
  description: string
  category: 'research' | 'brainstorming' | 'content-creation' | 'analysis' | 'synthesis' | 'custom'
  systemPrompt: string
  contextPrompt: string
  outputFormat: 'markdown' | 'json' | 'text' | 'structured'
  parameters: {
    temperature: number
    maxTokens: number
    includeCanvasContext: boolean
    includeFileContent: boolean
    includeConnections: boolean
    focusNodes?: string[]
  }
  isDefault: boolean
  isPersonalized: boolean
  createdAt: Date
  updatedAt: Date
}

export interface DeepAnalysisConfig {
  enableOCR: boolean
  enableTranscription: boolean
  enableSemanticAnalysis: boolean
  enableEntityExtraction: boolean
  enableSentimentAnalysis: boolean
  enableTopicModeling: boolean
  enableCrossReference: boolean
  languages: string[]
  confidenceThreshold: number
}

export interface FileAnalysisResult {
  fileId: string
  fileName: string
  fileType: string
  extractedText?: string
  transcript?: {
    text: string
    timestamps: Array<{
      start: number
      end: number
      text: string
      confidence: number
    }>
    language: string
    confidence: number
  }
  ocrResults?: {
    text: string
    boundingBoxes: Array<{
      text: string
      x: number
      y: number
      width: number
      height: number
      confidence: number
    }>
    language: string
  }
  semanticAnalysis?: {
    topics: Array<{
      name: string
      confidence: number
      keywords: string[]
    }>
    entities: Array<{
      text: string
      type: 'PERSON' | 'ORGANIZATION' | 'LOCATION' | 'DATE' | 'CONCEPT'
      confidence: number
      startOffset: number
      endOffset: number
    }>
    sentiment: {
      overall: 'positive' | 'negative' | 'neutral'
      confidence: number
      emotions?: Array<{
        emotion: string
        confidence: number
      }>
    }
    keyPhrases: Array<{
      phrase: string
      relevance: number
    }>
  }
  crossReferences?: Array<{
    targetFileId: string
    similarity: number
    commonTopics: string[]
    relationshipType: 'similar' | 'complementary' | 'contradictory' | 'sequential'
  }>
  processingTime: number
  confidence: number
  errors?: string[]
}

export interface IntelligentSuggestion {
  id: string
  type: 'connection' | 'node' | 'tag' | 'reorganization' | 'content'
  title: string
  description: string
  confidence: number
  reasoning: string
  action: {
    type: string
    parameters: Record<string, any>
  }
  relatedNodes: string[]
  priority: 'low' | 'medium' | 'high'
  category: string
}

export interface CanvasAnalysis {
  nodeCount: number
  connectionCount: number
  clusters: Array<{
    id: string
    nodes: string[]
    centralTopic: string
    density: number
    cohesion: number
  }>
  isolatedNodes: string[]
  hubNodes: Array<{
    nodeId: string
    connectionCount: number
    influence: number
  }>
  knowledgeGaps: Array<{
    description: string
    suggestedContent: string
    relatedNodes: string[]
    priority: number
  }>
  layoutOptimization: {
    currentScore: number
    suggestions: Array<{
      description: string
      expectedImprovement: number
      action: string
    }>
  }
  contentBalance: {
    typeDistribution: Record<string, number>
    recommendations: string[]
  }
}

export interface AIAgent {
  id: string
  name: string
  role: 'analyzer' | 'synthesizer' | 'curator' | 'researcher' | 'creative'
  capabilities: string[]
  customInstructions: CustomInstruction[]
  isActive: boolean
  performance: {
    tasksCompleted: number
    averageRating: number
    successRate: number
  }
}

export interface AIWorkflow {
  id: string
  name: string
  description: string
  steps: Array<{
    id: string
    name: string
    agentId: string
    instructionId: string
    inputSources: string[]
    outputTargets: string[]
    conditions?: Record<string, any>
  }>
  triggers: Array<{
    type: 'manual' | 'automatic' | 'scheduled' | 'event'
    condition: string
    parameters: Record<string, any>
  }>
  isActive: boolean
}
