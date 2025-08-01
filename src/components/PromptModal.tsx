import React, { useState } from 'react'
import { X, Send, Sparkles, FileText, MessageSquare, Edit, Zap } from 'lucide-react'
import { useBoardContext } from '../context/BoardContext'
import toast from 'react-hot-toast'

interface PromptModalProps {
  isOpen: boolean
  onClose: () => void
}

const PromptModal: React.FC<PromptModalProps> = ({ isOpen, onClose }) => {
  const { state, actions } = useBoardContext()
  const [prompt, setPrompt] = useState('')
  const [selectedType, setSelectedType] = useState<'article' | 'tweet' | 'script' | 'summary' | 'custom'>('summary')
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState('')

  const promptTypes = [
    {
      id: 'summary' as const,
      label: 'Summary',
      icon: FileText,
      description: 'Generate a comprehensive summary',
      placeholder: 'Summarize the main ideas from all my content...'
    },
    {
      id: 'article' as const,
      label: 'Article',
      icon: Edit,
      description: 'Write a detailed article',
      placeholder: 'Write an article about the key concepts in my canvas...'
    },
    {
      id: 'tweet' as const,
      label: 'Tweet Thread',
      icon: MessageSquare,
      description: 'Create social media content',
      placeholder: 'Create a tweet thread explaining the main points...'
    },
    {
      id: 'script' as const,
      label: 'Script',
      icon: Zap,
      description: 'Generate a presentation script',
      placeholder: 'Write a script for a presentation based on my research...'
    },
    {
      id: 'custom' as const,
      label: 'Custom',
      icon: Sparkles,
      description: 'Custom AI prompt',
      placeholder: 'Ask anything about your content...'
    }
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    setIsGenerating(true)
    
    try {
      // Simulate AI generation (in real app, this would call OpenAI API)
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const contextNodes = state.currentBoard?.nodes || []
      const mockResponse = generateMockResponse(prompt, selectedType, contextNodes)
      
      setResult(mockResponse)
      toast.success('Content generated successfully!')
      
      // Add the result as a new AI summary node
      actions.addNode({
        type: 'ai-summary',
        title: `AI Generated: ${promptTypes.find(t => t.id === selectedType)?.label}`,
        content: mockResponse,
        x: Math.random() * 300 + 100,
        y: Math.random() * 200 + 100,
        width: 300,
        height: 200,
        metadata: {
          summary: `Generated from prompt: "${prompt.substring(0, 50)}..."`,
          tags: ['ai-generated', selectedType, 'prompt'],
          keyPoints: extractKeyPoints(mockResponse)
        }
      })
      
    } catch (error) {
      toast.error('Failed to generate content')
      console.error('Generation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const generateMockResponse = (prompt: string, type: string, nodes: any[]) => {
    const nodeCount = nodes.length
    const nodeTypes = [...new Set(nodes.map(n => n.type))]
    
    switch (type) {
      case 'summary':
        return `# Content Summary

Based on your ${nodeCount} nodes covering ${nodeTypes.join(', ')} content, here are the key insights:

## Main Themes
- **Knowledge Organization**: Your canvas demonstrates a systematic approach to organizing diverse information sources
- **Content Integration**: Multiple media types work together to build comprehensive understanding
- **Visual Connections**: The mind mapping approach reveals relationships between concepts

## Key Findings
${nodes.slice(0, 3).map((node, i) => `${i + 1}. **${node.title}**: ${node.content.substring(0, 100)}...`).join('\n')}

## Recommendations
- Continue building connections between related concepts
- Consider adding more diverse content types for richer insights
- Use the AI assistant to explore deeper relationships between ideas

*This summary was generated from ${nodeCount} nodes in your canvas.*`

      case 'article':
        return `# The Power of Visual Knowledge Management

In today's information-rich world, the ability to organize, connect, and synthesize knowledge has become more crucial than ever. Your canvas, containing ${nodeCount} diverse content pieces, exemplifies this modern approach to learning and idea development.

## The Visual Advantage

Traditional note-taking methods often create isolated information silos. However, your visual approach demonstrates how different content types—${nodeTypes.join(', ')}—can work synergistically to build comprehensive understanding.

## Key Insights from Your Research

${nodes.slice(0, 2).map(node => `### ${node.title}\n${node.content.substring(0, 200)}...\n`).join('\n')}

## The Future of Learning

Your canvas represents a shift towards more dynamic, interconnected knowledge systems. By visualizing relationships between ideas, you're not just consuming information—you're creating new insights.

## Conclusion

The integration of AI-powered analysis with visual organization tools opens new possibilities for knowledge work. Your canvas is a testament to this evolution in how we process and understand complex information.

*Generated from your ${nodeCount}-node knowledge canvas.*`

      case 'tweet':
        return `🧠 Just discovered the power of visual knowledge management! 

Here's what I learned from organizing ${nodeCount} pieces of content:

🔗 1/ Connections matter more than individual pieces
Visual mind mapping reveals hidden relationships between ideas

📊 2/ Diverse content types = richer insights
Combining ${nodeTypes.join(', ')} creates comprehensive understanding

🤖 3/ AI + human curation = knowledge superpowers
Automated analysis + manual connections = breakthrough insights

💡 4/ The canvas becomes greater than the sum of its parts
${nodeCount} nodes working together tell a bigger story

What's your approach to organizing complex information? 

#KnowledgeManagement #VisualThinking #AI #ProductivityTips`

      case 'script':
        return `# Presentation Script: Visual Knowledge Management

## Opening (30 seconds)
"Good [morning/afternoon], everyone. Imagine having ${nodeCount} different pieces of information—videos, documents, audio files, images—and being able to see not just what they contain, but how they all connect. That's exactly what we're going to explore today."

## Main Content (2-3 minutes)

### The Challenge
"We live in an age of information overload. Traditional methods of organizing knowledge—folders, lists, linear notes—often fail to capture the rich relationships between ideas."

### The Solution
"Visual knowledge management changes this. By representing information as connected nodes on a canvas, we can see patterns that were previously invisible."

### Demonstration
"Let me show you what this looks like in practice. Here we have ${nodeCount} pieces of content, including ${nodeTypes.join(', ')}. Notice how they're not just isolated items—they're part of a living knowledge network."

### Key Benefits
"This approach offers three main advantages:
1. **Pattern Recognition**: Visual connections reveal insights
2. **Comprehensive Understanding**: Multiple content types provide richer context  
3. **AI Enhancement**: Automated analysis accelerates discovery"

## Closing (30 seconds)
"The future of knowledge work isn't about consuming more information—it's about creating better connections. Thank you."

*Script length: ~3-4 minutes | Generated from ${nodeCount} canvas nodes*`

      default:
        return `# AI Response to Your Query

Thank you for your question: "${prompt}"

Based on the ${nodeCount} nodes in your canvas, here's my analysis:

## Context Analysis
Your canvas contains diverse content types (${nodeTypes.join(', ')}) which provides a rich foundation for understanding your topic.

## Key Insights
${nodes.slice(0, 3).map((node, i) => `**${i + 1}. ${node.title}**\n${node.content.substring(0, 150)}...\n`).join('\n')}

## Recommendations
- Consider exploring the connections between these concepts further
- Look for patterns across your different content types
- Use the visual canvas to identify gaps in your knowledge

## Next Steps
Based on your current content, you might want to:
- Add more ${nodeTypes[0]} content for deeper insights
- Create explicit connections between related nodes
- Use additional AI prompts to explore specific aspects

*This response was generated from your ${nodeCount}-node knowledge canvas.*`
    }
  }

  const extractKeyPoints = (content: string): string[] => {
    const lines = content.split('\n').filter(line => line.trim())
    return lines
      .filter(line => line.includes('**') || line.startsWith('- ') || line.startsWith('• '))
      .slice(0, 5)
      .map(line => line.replace(/\*\*/g, '').replace(/^[- •] /, '').trim())
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">AI Assistant</h2>
              <p className="text-sm text-gray-600">Generate content from your canvas</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex h-[70vh]">
          {/* Left Panel - Input */}
          <div className="w-1/2 p-6 border-r border-gray-200 flex flex-col">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {promptTypes.map((type) => {
                  const Icon = type.icon
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`
                        p-3 rounded-lg border text-left transition-all
                        ${selectedType === type.id 
                          ? 'border-primary-500 bg-primary-50 text-primary-700' 
                          : 'border-gray-200 hover:border-gray-300'
                        }
                      `}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4" />
                        <span className="font-medium text-sm">{type.label}</span>
                      </div>
                      <p className="text-xs text-gray-600">{type.description}</p>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex-1 flex flex-col">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={promptTypes.find(t => t.id === selectedType)?.placeholder}
                className="flex-1 p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Context:</strong> {state.currentBoard?.nodes.length || 0} nodes will be used as context for generation
                </p>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="btn-primary mt-4 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <div className="spinner"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Generate Content
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Panel - Output */}
          <div className="w-1/2 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Generated Content</h3>
              {result && (
                <button
                  onClick={() => navigator.clipboard.writeText(result)}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Copy to Clipboard
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto">
              {result ? (
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                    {result}
                  </pre>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <Sparkles className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-sm">Generated content will appear here</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PromptModal
