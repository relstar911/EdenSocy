import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Menu, 
  Plus, 
  Undo, 
  Redo, 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  Save,
  Share,
  Sparkles,
  MessageSquare,
  Brain
} from 'lucide-react'
import { useBoardContext } from '../context/BoardContext'
import toast from 'react-hot-toast'

interface CanvasToolbarProps {
  onToggleSidebar: () => void
  onOpenPrompt: () => void
  onOpenAIInstructions: () => void
}

const CanvasToolbar: React.FC<CanvasToolbarProps> = ({ 
  onToggleSidebar, 
  onOpenPrompt,
  onOpenAIInstructions
}) => {
  const { state, actions } = useBoardContext()

  const handleSave = () => {
    // In a real app, this would save to backend
    toast.success('Board saved successfully!')
  }

  const handleShare = () => {
    // In a real app, this would generate a share link
    navigator.clipboard.writeText(window.location.href)
    toast.success('Share link copied to clipboard!')
  }

  const handleZoomIn = () => {
    const newZoom = Math.min(state.viewport.zoom * 1.2, 3)
    actions.updateViewport({ ...state.viewport, zoom: newZoom })
  }

  const handleZoomOut = () => {
    const newZoom = Math.max(state.viewport.zoom / 1.2, 0.1)
    actions.updateViewport({ ...state.viewport, zoom: newZoom })
  }

  const handleFitToScreen = () => {
    actions.updateViewport({ x: 0, y: 0, zoom: 1 })
  }

  const addTextNode = () => {
    const newNode = {
      type: 'text' as const,
      title: 'New Note',
      content: 'Click to edit this note...',
      x: Math.random() * 400 + 100,
      y: Math.random() * 300 + 100,
      width: 200,
      height: 120
    }
    actions.addNode(newNode)
  }

  return (
    <header className="toolbar h-16 flex items-center justify-between px-6 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
          <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-semibold hidden sm:block">EdenSocy</span>
        </Link>

        <div className="w-px h-6 bg-gray-300"></div>

        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5 text-gray-600" />
        </button>

        <div className="flex items-center gap-1">
          <button
            onClick={addTextNode}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Add Note"
          >
            <Plus className="w-5 h-5 text-gray-600" />
          </button>

          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors opacity-50 cursor-not-allowed"
            title="Undo (Coming Soon)"
          >
            <Undo className="w-5 h-5 text-gray-600" />
          </button>

          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors opacity-50 cursor-not-allowed"
            title="Redo (Coming Soon)"
          >
            <Redo className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Center Section - Board Title */}
      <div className="flex-1 flex justify-center">
        <div className="max-w-md">
          <input
            type="text"
            value={state.currentBoard?.name || 'Untitled Board'}
            className="text-center font-medium text-gray-900 bg-transparent border-none outline-none hover:bg-gray-50 rounded px-3 py-1 transition-colors"
            readOnly
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Zoom Controls */}
        <div className="flex items-center gap-1 mr-2">
          <button
            onClick={handleZoomOut}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4 text-gray-600" />
          </button>
          
          <span className="text-sm text-gray-600 min-w-[3rem] text-center">
            {Math.round(state.viewport.zoom * 100)}%
          </span>
          
          <button
            onClick={handleZoomIn}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4 text-gray-600" />
          </button>
          
          <button
            onClick={handleFitToScreen}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Fit to Screen"
          >
            <Maximize className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        <div className="w-px h-6 bg-gray-300"></div>

        {/* AI Prompt Button */}
        <button
          onClick={onOpenPrompt}
          className="btn-primary"
          title="AI Assistant"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">AI Assistant</span>
        </button>

        {/* AI Instructions Button */}
        <button
          onClick={onOpenAIInstructions}
          className="btn-secondary"
          title="Custom AI Instructions"
        >
          <Brain className="w-4 h-4" />
          <span className="hidden sm:inline">AI Instructions</span>
        </button>

        {/* Action Buttons */}
        <button
          onClick={handleSave}
          className="btn-secondary"
          title="Save Board"
        >
          <Save className="w-4 h-4" />
          <span className="hidden sm:inline">Save</span>
        </button>

        <button
          onClick={handleShare}
          className="btn-secondary"
          title="Share Board"
        >
          <Share className="w-4 h-4" />
          <span className="hidden sm:inline">Share</span>
        </button>
      </div>
    </header>
  )
}

export default CanvasToolbar
