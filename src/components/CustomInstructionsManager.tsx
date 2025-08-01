import React, { useState, useEffect } from 'react'
import { 
  Brain, 
  Plus, 
  Edit, 
  Trash2, 
  Copy, 
  Save,
  X,
  Zap,
  Target,
  Layers,
  BookOpen,
  Lightbulb,
  Search
} from 'lucide-react'
import { CustomInstruction } from '../types/ai'
import { useBoardContext } from '../context/BoardContext'
import toast from 'react-hot-toast'

interface CustomInstructionsManagerProps {
  isOpen: boolean
  onClose: () => void
}

const CustomInstructionsManager: React.FC<CustomInstructionsManagerProps> = ({
  isOpen,
  onClose
}) => {
  const { state } = useBoardContext()
  const [instructions, setInstructions] = useState<CustomInstruction[]>([])
  const [selectedInstruction, setSelectedInstruction] = useState<CustomInstruction | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Default instructions optimized for EdenSocy
  const defaultInstructions: Omit<CustomInstruction, 'id' | 'createdAt' | 'updatedAt'>[] = [
    {
      name: "Visual Knowledge Synthesizer",
      description: "Analyzes canvas structure and creates comprehensive knowledge synthesis",
      category: 'synthesis',
      systemPrompt: `You are an expert knowledge synthesizer specializing in visual information architecture. Your role is to analyze interconnected content nodes and create meaningful synthesis that reveals hidden patterns and insights.

Key principles:
- Understand spatial relationships between nodes as meaningful connections
- Recognize that proximity and clustering indicate conceptual relationships
- Consider the visual flow and hierarchy of information
- Identify knowledge gaps and suggest bridging concepts
- Create synthesis that enhances understanding rather than just summarizing`,
      contextPrompt: `Analyze the current canvas with {nodeCount} nodes and {connectionCount} connections. Focus on:
1. Spatial clustering patterns and their meaning
2. Hub nodes that serve as knowledge centers
3. Isolated concepts that need integration
4. Cross-domain connections that reveal insights
5. The overall knowledge architecture and flow`,
      outputFormat: 'markdown',
      parameters: {
        temperature: 0.7,
        maxTokens: 2000,
        includeCanvasContext: true,
        includeFileContent: true,
        includeConnections: true
      },
      isDefault: true,
      isPersonalized: false
    },
    {
      name: "Research Gap Identifier",
      description: "Identifies missing information and suggests research directions",
      category: 'research',
      systemPrompt: `You are a research strategist who excels at identifying knowledge gaps and suggesting targeted research directions. You understand how to build comprehensive knowledge bases through systematic inquiry.

Your expertise includes:
- Identifying conceptual gaps in knowledge structures
- Suggesting specific research questions and sources
- Recognizing when information is incomplete or biased
- Proposing methodologies for filling knowledge gaps
- Understanding interdisciplinary connections`,
      contextPrompt: `Examine the knowledge structure represented by these {nodeCount} nodes. Identify:
1. Missing foundational concepts
2. Unexplored connections between domains
3. Contradictions that need resolution
4. Areas where depth is lacking
5. Emerging questions from the current content`,
      outputFormat: 'structured',
      parameters: {
        temperature: 0.6,
        maxTokens: 1500,
        includeCanvasContext: true,
        includeFileContent: true,
        includeConnections: true
      },
      isDefault: true,
      isPersonalized: false
    },
    {
      name: "Creative Ideation Catalyst",
      description: "Generates innovative ideas and creative connections",
      category: 'brainstorming',
      systemPrompt: `You are a creative catalyst who excels at generating innovative ideas by finding unexpected connections between concepts. You think laterally and help users break out of conventional thinking patterns.

Your approach:
- Look for unusual combinations and juxtapositions
- Apply analogical thinking across domains
- Generate multiple perspectives on the same concept
- Suggest creative applications and implementations
- Challenge assumptions and conventional wisdom`,
      contextPrompt: `Using the {nodeCount} concepts in this canvas as creative raw material, generate innovative ideas by:
1. Finding unexpected connections between distant concepts
2. Applying concepts from one domain to another
3. Imagining future applications and implications
4. Creating novel combinations and hybrids
5. Challenging existing assumptions in the content`,
      outputFormat: 'markdown',
      parameters: {
        temperature: 0.9,
        maxTokens: 1800,
        includeCanvasContext: true,
        includeFileContent: true,
        includeConnections: true
      },
      isDefault: true,
      isPersonalized: false
    },
    {
      name: "Content Curator & Organizer",
      description: "Optimizes content organization and suggests improvements",
      category: 'analysis',
      systemPrompt: `You are an expert information architect who specializes in optimizing knowledge organization for maximum comprehension and utility. You understand how visual arrangement affects understanding.

Your skills include:
- Analyzing information hierarchy and flow
- Suggesting optimal grouping and categorization
- Identifying redundancies and consolidation opportunities
- Recommending visual organization improvements
- Creating taxonomies and classification systems`,
      contextPrompt: `Analyze the organization of this {nodeCount}-node canvas and suggest improvements:
1. Current clustering and categorization effectiveness
2. Optimal grouping strategies for better comprehension
3. Redundant or overlapping content that could be consolidated
4. Missing organizational structures or hierarchies
5. Visual arrangement suggestions for improved flow`,
      outputFormat: 'structured',
      parameters: {
        temperature: 0.5,
        maxTokens: 1600,
        includeCanvasContext: true,
        includeFileContent: false,
        includeConnections: true
      },
      isDefault: true,
      isPersonalized: false
    }
  ]

  useEffect(() => {
    // Load instructions from localStorage or initialize with defaults
    const savedInstructions = localStorage.getItem('edensocy-custom-instructions')
    if (savedInstructions) {
      setInstructions(JSON.parse(savedInstructions))
    } else {
      const initialInstructions = defaultInstructions.map(inst => ({
        ...inst,
        id: `inst_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date(),
        updatedAt: new Date()
      }))
      setInstructions(initialInstructions)
      localStorage.setItem('edensocy-custom-instructions', JSON.stringify(initialInstructions))
    }
  }, [])

  const getCategoryIcon = (category: CustomInstruction['category']) => {
    switch (category) {
      case 'research': return BookOpen
      case 'brainstorming': return Lightbulb
      case 'content-creation': return Edit
      case 'analysis': return Target
      case 'synthesis': return Layers
      case 'custom': return Zap
      default: return Brain
    }
  }

  const getCategoryColor = (category: CustomInstruction['category']) => {
    switch (category) {
      case 'research': return 'text-blue-600 bg-blue-100'
      case 'brainstorming': return 'text-yellow-600 bg-yellow-100'
      case 'content-creation': return 'text-green-600 bg-green-100'
      case 'analysis': return 'text-purple-600 bg-purple-100'
      case 'synthesis': return 'text-indigo-600 bg-indigo-100'
      case 'custom': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const filteredInstructions = instructions.filter(inst =>
    inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inst.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inst.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSaveInstruction = (instruction: CustomInstruction) => {
    const updatedInstructions = instructions.map(inst =>
      inst.id === instruction.id ? { ...instruction, updatedAt: new Date() } : inst
    )
    setInstructions(updatedInstructions)
    localStorage.setItem('edensocy-custom-instructions', JSON.stringify(updatedInstructions))
    setIsEditing(false)
    setSelectedInstruction(null)
    toast.success('Instruction saved successfully!')
  }

  const handleDeleteInstruction = (id: string) => {
    const updatedInstructions = instructions.filter(inst => inst.id !== id)
    setInstructions(updatedInstructions)
    localStorage.setItem('edensocy-custom-instructions', JSON.stringify(updatedInstructions))
    setSelectedInstruction(null)
    toast.success('Instruction deleted')
  }

  const handleDuplicateInstruction = (instruction: CustomInstruction) => {
    const newInstruction = {
      ...instruction,
      id: `inst_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: `${instruction.name} (Copy)`,
      isDefault: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    const updatedInstructions = [...instructions, newInstruction]
    setInstructions(updatedInstructions)
    localStorage.setItem('edensocy-custom-instructions', JSON.stringify(updatedInstructions))
    toast.success('Instruction duplicated')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Custom AI Instructions</h2>
              <p className="text-sm text-gray-600">Optimize AI behavior for your specific needs</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-80px)]">
          {/* Left Panel - Instructions List */}
          <div className="w-1/3 border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="relative mb-4">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search instructions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => {
                  const newInstruction: CustomInstruction = {
                    id: `inst_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                    name: 'New Custom Instruction',
                    description: 'Describe what this instruction does',
                    category: 'custom',
                    systemPrompt: 'You are an AI assistant specialized in...',
                    contextPrompt: 'Analyze the canvas context and...',
                    outputFormat: 'markdown',
                    parameters: {
                      temperature: 0.7,
                      maxTokens: 1500,
                      includeCanvasContext: true,
                      includeFileContent: true,
                      includeConnections: true
                    },
                    isDefault: false,
                    isPersonalized: true,
                    createdAt: new Date(),
                    updatedAt: new Date()
                  }
                  setSelectedInstruction(newInstruction)
                  setIsEditing(true)
                }}
                className="btn-primary w-full justify-center"
              >
                <Plus className="w-4 h-4" />
                New Instruction
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filteredInstructions.map((instruction) => {
                const Icon = getCategoryIcon(instruction.category)
                const colorClass = getCategoryColor(instruction.category)
                
                return (
                  <div
                    key={instruction.id}
                    onClick={() => setSelectedInstruction(instruction)}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedInstruction?.id === instruction.id ? 'bg-purple-50 border-purple-200' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate">
                          {instruction.name}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                          {instruction.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600 capitalize">
                            {instruction.category}
                          </span>
                          {instruction.isDefault && (
                            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Panel - Instruction Details/Editor */}
          <div className="flex-1 flex flex-col">
            {selectedInstruction ? (
              <InstructionEditor
                instruction={selectedInstruction}
                isEditing={isEditing}
                onEdit={() => setIsEditing(true)}
                onSave={handleSaveInstruction}
                onCancel={() => {
                  setIsEditing(false)
                  if (!instructions.find(i => i.id === selectedInstruction.id)) {
                    setSelectedInstruction(null)
                  }
                }}
                onDelete={() => handleDeleteInstruction(selectedInstruction.id)}
                onDuplicate={() => handleDuplicateInstruction(selectedInstruction)}
                canvasContext={{
                  nodeCount: state.currentBoard?.nodes.length || 0,
                  connectionCount: state.currentBoard?.connections.length || 0
                }}
              />
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Select an Instruction
                  </h3>
                  <p className="text-gray-600">
                    Choose an instruction to view details or create a new one
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Instruction Editor Component
interface InstructionEditorProps {
  instruction: CustomInstruction
  isEditing: boolean
  onEdit: () => void
  onSave: (instruction: CustomInstruction) => void
  onCancel: () => void
  onDelete: () => void
  onDuplicate: () => void
  canvasContext: {
    nodeCount: number
    connectionCount: number
  }
}

const InstructionEditor: React.FC<InstructionEditorProps> = ({
  instruction,
  isEditing,
  onEdit,
  onSave,
  onCancel,
  onDelete,
  onDuplicate,
  canvasContext
}) => {
  const [editedInstruction, setEditedInstruction] = useState<CustomInstruction>(instruction)

  useEffect(() => {
    setEditedInstruction(instruction)
  }, [instruction])

  const handleSave = () => {
    onSave(editedInstruction)
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            {isEditing ? (
              <input
                type="text"
                value={editedInstruction.name}
                onChange={(e) => setEditedInstruction({
                  ...editedInstruction,
                  name: e.target.value
                })}
                className="text-xl font-semibold text-gray-900 bg-transparent border-none outline-none focus:bg-gray-50 rounded px-2 py-1"
              />
            ) : (
              <h3 className="text-xl font-semibold text-gray-900">{instruction.name}</h3>
            )}
            {isEditing ? (
              <input
                type="text"
                value={editedInstruction.description}
                onChange={(e) => setEditedInstruction({
                  ...editedInstruction,
                  description: e.target.value
                })}
                className="text-sm text-gray-600 bg-transparent border-none outline-none focus:bg-gray-50 rounded px-2 py-1 w-full mt-1"
              />
            ) : (
              <p className="text-sm text-gray-600 mt-1">{instruction.description}</p>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <button onClick={handleSave} className="btn-primary">
                  <Save className="w-4 h-4" />
                  Save
                </button>
                <button onClick={onCancel} className="btn-secondary">
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button onClick={onEdit} className="btn-secondary">
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button onClick={onDuplicate} className="btn-secondary">
                  <Copy className="w-4 h-4" />
                  Duplicate
                </button>
                {!instruction.isDefault && (
                  <button
                    onClick={onDelete}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Category and Parameters */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            {isEditing ? (
              <select
                value={editedInstruction.category}
                onChange={(e) => setEditedInstruction({
                  ...editedInstruction,
                  category: e.target.value as CustomInstruction['category']
                })}
                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="research">Research</option>
                <option value="brainstorming">Brainstorming</option>
                <option value="content-creation">Content Creation</option>
                <option value="analysis">Analysis</option>
                <option value="synthesis">Synthesis</option>
                <option value="custom">Custom</option>
              </select>
            ) : (
              <span className="inline-block px-3 py-1 bg-gray-100 rounded-lg text-gray-700 capitalize">
                {instruction.category}
              </span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Output Format
            </label>
            {isEditing ? (
              <select
                value={editedInstruction.outputFormat}
                onChange={(e) => setEditedInstruction({
                  ...editedInstruction,
                  outputFormat: e.target.value as CustomInstruction['outputFormat']
                })}
                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="markdown">Markdown</option>
                <option value="json">JSON</option>
                <option value="text">Plain Text</option>
                <option value="structured">Structured</option>
              </select>
            ) : (
              <span className="inline-block px-3 py-1 bg-gray-100 rounded-lg text-gray-700 capitalize">
                {instruction.outputFormat}
              </span>
            )}
          </div>
        </div>

        {/* System Prompt */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            System Prompt
          </label>
          {isEditing ? (
            <textarea
              value={editedInstruction.systemPrompt}
              onChange={(e) => setEditedInstruction({
                ...editedInstruction,
                systemPrompt: e.target.value
              })}
              rows={8}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono text-sm"
              placeholder="Define the AI's role, expertise, and approach..."
            />
          ) : (
            <div className="p-3 bg-gray-50 rounded-lg font-mono text-sm whitespace-pre-wrap">
              {instruction.systemPrompt}
            </div>
          )}
        </div>

        {/* Context Prompt */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Context Prompt Template
          </label>
          {isEditing ? (
            <textarea
              value={editedInstruction.contextPrompt}
              onChange={(e) => setEditedInstruction({
                ...editedInstruction,
                contextPrompt: e.target.value
              })}
              rows={6}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono text-sm"
              placeholder="Template for contextual information (use {nodeCount}, {connectionCount}, etc.)"
            />
          ) : (
            <div className="p-3 bg-gray-50 rounded-lg font-mono text-sm whitespace-pre-wrap">
              {instruction.contextPrompt
                .replace('{nodeCount}', canvasContext.nodeCount.toString())
                .replace('{connectionCount}', canvasContext.connectionCount.toString())
              }
            </div>
          )}
        </div>

        {/* Parameters */}
        {isEditing && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Temperature: {editedInstruction.parameters.temperature}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={editedInstruction.parameters.temperature}
                onChange={(e) => setEditedInstruction({
                  ...editedInstruction,
                  parameters: {
                    ...editedInstruction.parameters,
                    temperature: parseFloat(e.target.value)
                  }
                })}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Tokens
              </label>
              <input
                type="number"
                value={editedInstruction.parameters.maxTokens}
                onChange={(e) => setEditedInstruction({
                  ...editedInstruction,
                  parameters: {
                    ...editedInstruction.parameters,
                    maxTokens: parseInt(e.target.value)
                  }
                })}
                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        )}

        {/* Context Options */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Context Inclusion
          </label>
          <div className="space-y-2">
            {[
              { key: 'includeCanvasContext', label: 'Include Canvas Structure' },
              { key: 'includeFileContent', label: 'Include File Content' },
              { key: 'includeConnections', label: 'Include Node Connections' }
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editedInstruction.parameters[key as keyof typeof editedInstruction.parameters] as boolean}
                  onChange={(e) => setEditedInstruction({
                    ...editedInstruction,
                    parameters: {
                      ...editedInstruction.parameters,
                      [key]: e.target.checked
                    }
                  })}
                  disabled={!isEditing}
                  className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-sm text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomInstructionsManager
