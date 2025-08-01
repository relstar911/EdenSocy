import React, { useState, useEffect } from 'react'
import CanvasToolbar from '../components/CanvasToolbar'
import CanvasSidebar from '../components/CanvasSidebar'
import CanvasArea from '../components/CanvasArea'
import PromptModal from '../components/PromptModal'
import CustomInstructionsManager from '../components/CustomInstructionsManager'
import DeepFileAnalysis from '../components/DeepFileAnalysis'
import { useBoardContext } from '../context/BoardContext'
import { Menu, X } from 'lucide-react'

const CanvasPage: React.FC = () => {
  const { state, actions } = useBoardContext()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [promptModalOpen, setPromptModalOpen] = useState(false)
  const [aiInstructionsOpen, setAiInstructionsOpen] = useState(false)
  const [deepAnalysisOpen, setDeepAnalysisOpen] = useState(false)
  const [selectedNodeForAnalysis, setSelectedNodeForAnalysis] = useState<any>(null)

  useEffect(() => {
    // If no current board, create a new one
    if (!state.currentBoard) {
      actions.createBoard('Untitled Board', 'A new canvas for your ideas')
    }
  }, [state.currentBoard, actions])

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const openPromptModal = () => {
    setPromptModalOpen(true)
  }

  const closePromptModal = () => {
    setPromptModalOpen(false)
  }

  const openAIInstructions = () => {
    setAiInstructionsOpen(true)
  }

  const closeAIInstructions = () => {
    setAiInstructionsOpen(false)
  }

  const openDeepAnalysis = (node: any) => {
    setSelectedNodeForAnalysis(node)
    setDeepAnalysisOpen(true)
  }

  const closeDeepAnalysis = () => {
    setDeepAnalysisOpen(false)
    setSelectedNodeForAnalysis(null)
  }

  const handleAnalysisComplete = (result: any) => {
    // Update the node with analysis results
    if (selectedNodeForAnalysis) {
      actions.updateNode(selectedNodeForAnalysis.id, {
        metadata: {
          ...selectedNodeForAnalysis.metadata,
          analysisResult: result,
          lastAnalyzed: new Date()
        }
      })
    }
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Toolbar */}
      <CanvasToolbar 
        onToggleSidebar={toggleSidebar}
        onOpenPrompt={openPromptModal}
        onOpenAIInstructions={openAIInstructions}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className={`
          sidebar transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-80' : 'w-0'}
          ${sidebarOpen ? 'opacity-100' : 'opacity-0'}
          overflow-hidden
        `}>
          <CanvasSidebar />
        </div>

        {/* Canvas Area */}
        <div className="flex-1 relative">
          <CanvasArea 
            onDeepAnalysis={openDeepAnalysis}
          />
          
          {/* Mobile Sidebar Toggle */}
          <button
            onClick={toggleSidebar}
            className="md:hidden fixed top-20 left-4 z-50 bg-white rounded-lg shadow-lg p-2 border border-gray-200"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5 text-gray-600" />
            ) : (
              <Menu className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Prompt Modal */}
      {promptModalOpen && (
        <PromptModal 
          isOpen={promptModalOpen}
          onClose={closePromptModal}
        />
      )}

      {/* Custom AI Instructions Modal */}
      {aiInstructionsOpen && (
        <CustomInstructionsManager 
          isOpen={aiInstructionsOpen}
          onClose={closeAIInstructions}
        />
      )}

      {/* Deep File Analysis Modal */}
      {deepAnalysisOpen && selectedNodeForAnalysis && (
        <DeepFileAnalysis
          node={selectedNodeForAnalysis}
          isOpen={deepAnalysisOpen}
          onClose={closeDeepAnalysis}
          onAnalysisComplete={handleAnalysisComplete}
        />
      )}

      {/* Loading Overlay */}
      {state.isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 flex items-center gap-4">
            <div className="spinner"></div>
            <span className="text-gray-700">Processing...</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default CanvasPage
