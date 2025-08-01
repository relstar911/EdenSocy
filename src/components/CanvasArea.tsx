import React, { useRef, useState, useEffect, useCallback } from 'react'
import { useBoardContext } from '../context/BoardContext'
import { Node as NodeType, Connection } from '../types'
import CanvasNode from './CanvasNode'
import ConnectionLine from './ConnectionLine'

interface CanvasAreaProps {
  onDeepAnalysis?: (node: NodeType) => void
}

const CanvasArea: React.FC<CanvasAreaProps> = ({ onDeepAnalysis }) => {
  const { state, actions } = useBoardContext()
  const canvasRef = useRef<HTMLDivElement>(null)
  const [isPanning, setIsPanning] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectionStart, setConnectionStart] = useState<string | null>(null)
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 })

  // Smooth zoom with mouse position tracking
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!canvasRef.current) return
    
    const rect = canvasRef.current.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    
    // Calculate zoom factor (smoother increments)
    const zoomFactor = e.deltaY > 0 ? 0.95 : 1.05
    const newZoom = Math.max(0.1, Math.min(5, state.viewport.zoom * zoomFactor))
    
    // Calculate zoom center point
    const zoomCenterX = (mouseX - state.viewport.x) / state.viewport.zoom
    const zoomCenterY = (mouseY - state.viewport.y) / state.viewport.zoom
    
    // Adjust viewport to zoom around mouse position
    const newX = mouseX - zoomCenterX * newZoom
    const newY = mouseY - zoomCenterY * newZoom
    
    actions.updateViewport({
      x: newX,
      y: newY,
      zoom: newZoom
    })
  }, [state.viewport, actions])

  // Smooth panning with momentum
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && (e.shiftKey || e.altKey))) {
      setIsPanning(true)
      setLastMousePos({ x: e.clientX, y: e.clientY })
      e.preventDefault()
      e.stopPropagation()
    }
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isPanning) {
      const deltaX = e.clientX - lastMousePos.x
      const deltaY = e.clientY - lastMousePos.y
      
      // Smooth panning with requestAnimationFrame for better performance
      requestAnimationFrame(() => {
        actions.updateViewport({
          ...state.viewport,
          x: state.viewport.x + deltaX,
          y: state.viewport.y + deltaY
        })
      })
      
      setLastMousePos({ x: e.clientX, y: e.clientY })
    }
  }, [isPanning, lastMousePos, state.viewport, actions])

  const handleMouseUp = useCallback(() => {
    setIsPanning(false)
  }, [])

  // Global mouse events for smooth dragging outside canvas
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isPanning) {
        const deltaX = e.clientX - lastMousePos.x
        const deltaY = e.clientY - lastMousePos.y
        
        requestAnimationFrame(() => {
          actions.updateViewport({
            ...state.viewport,
            x: state.viewport.x + deltaX,
            y: state.viewport.y + deltaY
          })
        })
        
        setLastMousePos({ x: e.clientX, y: e.clientY })
      }
    }

    const handleGlobalMouseUp = () => {
      setIsPanning(false)
    }

    if (isPanning) {
      document.addEventListener('mousemove', handleGlobalMouseMove)
      document.addEventListener('mouseup', handleGlobalMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove)
      document.removeEventListener('mouseup', handleGlobalMouseUp)
    }
  }, [isPanning, lastMousePos, state.viewport, actions])

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current) {
      actions.selectNodes([])
    }
  }

  const handleNodeSelect = (nodeId: string, multiSelect: boolean) => {
    if (multiSelect) {
      const currentSelection = state.selectedNodes
      if (currentSelection.includes(nodeId)) {
        actions.selectNodes(currentSelection.filter(id => id !== nodeId))
      } else {
        actions.selectNodes([...currentSelection, nodeId])
      }
    } else {
      actions.selectNodes([nodeId])
    }
  }

  const handleNodeConnect = (nodeId: string) => {
    if (!isConnecting) {
      setIsConnecting(true)
      setConnectionStart(nodeId)
    } else if (connectionStart && connectionStart !== nodeId) {
      actions.addConnection(connectionStart, nodeId)
      setIsConnecting(false)
      setConnectionStart(null)
    }
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      state.selectedNodes.forEach(nodeId => {
        actions.deleteNode(nodeId)
      })
    } else if (e.key === 'Escape') {
      setIsConnecting(false)
      setConnectionStart(null)
      actions.selectNodes([])
    }
  }

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [state.selectedNodes])

  // Smooth transform with CSS transitions
  const canvasStyle = {
    transform: `translate(${state.viewport.x}px, ${state.viewport.y}px) scale(${state.viewport.zoom})`,
    transformOrigin: '0 0',
    transition: isPanning ? 'none' : 'transform 0.1s ease-out',
    willChange: 'transform'
  }

  return (
    <div
      ref={canvasRef}
      className="canvas-container w-full h-full relative overflow-hidden select-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
      onClick={handleCanvasClick}
      style={{ 
        cursor: isPanning ? 'grabbing' : 'grab',
        touchAction: 'none' // Prevent browser zoom on touch devices
      }}
    >
      {/* Canvas Content */}
      <div style={canvasStyle} className="relative">
        {/* Connection Lines */}
        <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="#6b7280"
              />
            </marker>
          </defs>
          {state.currentBoard?.connections.map((connection: Connection) => (
            <ConnectionLine
              key={`${connection.from}-${connection.to}`}
              connection={connection}
              nodes={state.currentBoard?.nodes || []}
            />
          ))}
        </svg>

        {/* Nodes */}
        {state.currentBoard?.nodes.map((node: NodeType) => (
          <CanvasNode
            key={node.id}
            node={node}
            isSelected={state.selectedNodes.includes(node.id)}
            isConnecting={isConnecting}
            onSelect={handleNodeSelect}
            onConnect={handleNodeConnect}
            onUpdate={(updates) => actions.updateNode(node.id, updates)}
            onDeepAnalysis={onDeepAnalysis}
          />
        ))}

        {/* Connection Preview Line */}
        {isConnecting && connectionStart && (
          <div className="absolute inset-0 pointer-events-none">
            <svg className="w-full h-full">
              <line
                x1={state.currentBoard?.nodes.find((n: NodeType) => n.id === connectionStart)?.x || 0}
                y1={state.currentBoard?.nodes.find((n: NodeType) => n.id === connectionStart)?.y || 0}
                x2={lastMousePos.x / state.viewport.zoom - state.viewport.x / state.viewport.zoom}
                y2={lastMousePos.y / state.viewport.zoom - state.viewport.y / state.viewport.zoom}
                stroke="#3b82f6"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2 bg-white rounded-lg shadow-lg border border-gray-200 p-2">
        <button
          onClick={() => actions.updateViewport({ ...state.viewport, zoom: Math.min(5, state.viewport.zoom * 1.2) })}
          className="p-2 hover:bg-gray-100 rounded transition-colors"
          title="Zoom In"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
        <button
          onClick={() => actions.updateViewport({ ...state.viewport, zoom: Math.max(0.1, state.viewport.zoom * 0.8) })}
          className="p-2 hover:bg-gray-100 rounded transition-colors"
          title="Zoom Out"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
          </svg>
        </button>
        <button
          onClick={() => actions.updateViewport({ x: 0, y: 0, zoom: 1 })}
          className="p-2 hover:bg-gray-100 rounded transition-colors text-xs"
          title="Reset View"
        >
          {Math.round(state.viewport.zoom * 100)}%
        </button>
      </div>
    </div>
  )
}

export default CanvasArea
