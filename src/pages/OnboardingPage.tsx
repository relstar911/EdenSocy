import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Play, FileText, Brain, Zap } from 'lucide-react'
import { useBoardContext } from '../context/BoardContext'

const OnboardingPage: React.FC = () => {
  const { actions } = useBoardContext()

  useEffect(() => {
    // Create demo board with sample content
    const demoBoard = actions.createBoard(
      'Welcome to EdenSocy! 🌱',
      'This demo board shows you how to use all the core features'
    )

    const demoNodes = [
      {
        type: 'video' as const,
        title: 'Welcome to EdenSocy',
        content: 'Introduction video explaining the concept of visual knowledge management',
        x: 100,
        y: 100,
        width: 200,
        height: 120,
        metadata: {
          duration: 180,
          tags: ['introduction', 'tutorial'],
          summary: 'Learn how to organize your ideas visually'
        }
      },
      {
        type: 'pdf' as const,
        title: 'Research Paper: Mind Mapping',
        content: 'Academic research on the effectiveness of visual learning techniques',
        x: 400,
        y: 100,
        width: 200,
        height: 120,
        metadata: {
          tags: ['research', 'mind-mapping', 'learning'],
          summary: 'Scientific evidence supporting visual knowledge organization',
          keyPoints: [
            'Visual learning improves retention by 65%',
            'Mind maps enhance creative thinking',
            'Spatial organization aids memory recall'
          ]
        }
      },
      {
        type: 'ai-summary' as const,
        title: 'Key Insights',
        content: 'AI-generated summary of your knowledge base connections and patterns',
        x: 100,
        y: 300,
        width: 200,
        height: 120,
        metadata: {
          tags: ['ai-generated', 'insights', 'patterns'],
          summary: 'Discover hidden connections in your knowledge',
          keyPoints: [
            'Found 3 recurring themes',
            'Identified knowledge gaps',
            'Suggested new connections'
          ]
        }
      },
      {
        type: 'text' as const,
        title: 'Project Ideas',
        content: 'Brainstorming session notes for upcoming projects and creative endeavors',
        x: 400,
        y: 300,
        width: 200,
        height: 120,
        metadata: {
          tags: ['brainstorming', 'projects', 'creativity'],
          summary: 'Collection of innovative project concepts'
        }
      }
    ]

    demoNodes.forEach(nodeData => {
      actions.addNode(nodeData)
    })

    // Add connections between nodes
    setTimeout(() => {
      if (demoBoard.nodes.length >= 4) {
        actions.addConnection(demoBoard.nodes[0].id, demoBoard.nodes[1].id, 'relation')
        actions.addConnection(demoBoard.nodes[2].id, demoBoard.nodes[3].id, 'flow')
      }
    }, 100)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="container mx-auto px-6 py-6">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <Link to="/canvas" className="btn-primary">
            Start Creating
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Welcome to EdenSocy! 🌱
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Let's take a quick tour of how to grow your ideas visually
            </p>
          </div>

          {/* Feature Walkthrough */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Play className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">1. Import Content</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Drag and drop videos, audio files, PDFs, or images onto your canvas. 
                We support YouTube links, file uploads, and various document formats.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Try:</strong> Click the "+" button in the canvas toolbar to add different content types
                </p>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">2. AI Analysis</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Our AI automatically analyzes your content to extract key points, 
                generate summaries, and identify important topics and connections.
              </p>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Look for:</strong> Green nodes with AI-generated summaries and insights
                </p>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">3. Create Connections</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Connect related ideas by dragging from one node to another. 
                Build visual mind maps that show how your concepts relate.
              </p>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Tip:</strong> Hold Shift and click two nodes to connect them quickly
                </p>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">4. AI Assistant</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Use the prompt agent to generate content based on everything in your canvas. 
                Create articles, tweets, summaries, and more.
              </p>
              <div className="bg-orange-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Try:</strong> Type a prompt like "Write a summary of the main ideas"
                </p>
              </div>
            </div>
          </div>

          {/* Demo Board Preview */}
          <div className="card mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Demo Board Created! 🎉
            </h3>
            <p className="text-gray-600 mb-6">
              We've created a sample board with example nodes and connections. 
              You can explore it to see how everything works together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/canvas" className="btn-primary">
                Explore Demo Board
              </Link>
              <button className="btn-secondary">
                Create New Board
              </button>
            </div>
          </div>

          {/* Quick Tips */}
          <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-8 text-white">
            <h3 className="text-xl font-semibold mb-4">Quick Tips for Success 💡</h3>
            <div className="grid md:grid-cols-2 gap-4 text-green-100">
              <div>
                <strong className="text-white">Keyboard Shortcuts:</strong>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>• Space + Drag: Pan around canvas</li>
                  <li>• Ctrl + Scroll: Zoom in/out</li>
                  <li>• Delete: Remove selected nodes</li>
                </ul>
              </div>
              <div>
                <strong className="text-white">Best Practices:</strong>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>• Start with your main topic in the center</li>
                  <li>• Use colors to group related concepts</li>
                  <li>• Keep node titles short and descriptive</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OnboardingPage
