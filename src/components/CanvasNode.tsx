import React, { useState, useRef, useCallback, useEffect } from 'react'
import { Node } from '../types'
import { 
  Play, 
  Mic, 
  FileText, 
  Image, 
  Brain, 
  Type,
  Edit3,
  Link,
  Trash2,
  MoreVertical,
  Zap
} from 'lucide-react'

interface CanvasNodeProps {
  node: Node
  isSelected: boolean
  isConnecting: boolean
  onSelect: (nodeId: string, multiSelect: boolean) => void
  onConnect: (nodeId: string) => void
  onUpdate: (updates: Partial<Node>) => void
  onDeepAnalysis?: (node: Node) => void
}

const CanvasNode: React.FC<CanvasNodeProps> = ({
  node,
  isSelected,
  isConnecting,
  onSelect,
  onConnect,
  onUpdate,
  onDeepAnalysis
}) => {
  const [isDragging, setIsDragging] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(node.title)
  const nodeRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ isDragging: false, startPos: { x: 0, y: 0 } })

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return // Only left mouse button
    
    e.preventDefault()
    e.stopPropagation()
    
    setIsDragging(true)
    setShowMenu(false)
    
    dragRef.current = {
      isDragging: true,
      startPos: { x: e.clientX, y: e.clientY }
    }
    
    // Select node on mouse down
    onSelect(node.id, e.ctrlKey || e.metaKey)
  }, [node.id, onSelect])

  // Global mouse events for smooth dragging
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!dragRef.current.isDragging) return
      
      const deltaX = e.clientX - dragRef.current.startPos.x
      const deltaY = e.clientY - dragRef.current.startPos.y
      
      // Only start dragging if moved more than 3px (prevents accidental drags)
      if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
        requestAnimationFrame(() => {
          onUpdate({
            x: node.x + deltaX,
            y: node.y + deltaY
          })
        })
        
        dragRef.current.startPos = { x: e.clientX, y: e.clientY }
      }
    }

    const handleGlobalMouseUp = (e: MouseEvent) => {
      if (dragRef.current.isDragging) {
        const deltaX = e.clientX - dragRef.current.startPos.x
        const deltaY = e.clientY - dragRef.current.startPos.y
        
        // If barely moved, treat as click
        if (Math.abs(deltaX) <= 3 && Math.abs(deltaY) <= 3) {
          onSelect(node.id, e.ctrlKey || e.metaKey)
        }
        
        setIsDragging(false)
        dragRef.current.isDragging = false
      }
    }

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove)
      document.addEventListener('mouseup', handleGlobalMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove)
      document.removeEventListener('mouseup', handleGlobalMouseUp)
    }
  }, [isDragging, node.x, node.y, node.id, onUpdate, onSelect])

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isDragging) {
      onSelect(node.id, e.ctrlKey || e.metaKey)
    }
  }

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsEditing(true)
  }

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowMenu(!showMenu)
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditTitle(e.target.value)
  }

  const handleTitleSubmit = () => {
    onUpdate({ title: editTitle })
    setIsEditing(false)
  }

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleSubmit()
    } else if (e.key === 'Escape') {
      setEditTitle(node.title)
      setIsEditing(false)
    }
  }

  const getNodeIcon = () => {
    switch (node.type) {
      case 'video': return Play
      case 'audio': return Mic
      case 'pdf': return FileText
      case 'image': return Image
      case 'ai-summary': return Brain
      default: return Type
    }
  }

  const getNodeColor = () => {
    switch (node.type) {
      case 'video': return 'bg-red-100 border-red-300 text-red-800'
      case 'audio': return 'bg-purple-100 border-purple-300 text-purple-800'
      case 'pdf': return 'bg-blue-100 border-blue-300 text-blue-800'
      case 'image': return 'bg-green-100 border-green-300 text-green-800'
      case 'ai-summary': return 'bg-yellow-100 border-yellow-300 text-yellow-800'
      default: return 'bg-gray-100 border-gray-300 text-gray-800'
    }
  }

  const Icon = getNodeIcon()
  const colorClass = getNodeColor()

  return (
    <div
      ref={nodeRef}
      className={`
        absolute canvas-node select-none cursor-move
        ${colorClass}
        ${isSelected ? 'ring-2 ring-primary-500 ring-opacity-50' : ''}
        ${isDragging ? 'shadow-lg scale-105 z-50' : 'shadow-md hover:shadow-lg'}
        ${isConnecting ? 'cursor-crosshair' : 'cursor-move'}
        transition-all duration-200 ease-out
        rounded-lg border-2 p-3 min-w-[200px] max-w-[300px]
      `}
      style={{
        left: node.x,
        top: node.y,
        transform: isDragging ? 'scale(1.05)' : 'scale(1)',
        zIndex: isDragging ? 1000 : isSelected ? 100 : 10,
        willChange: 'transform'
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
    >
      {/* Node Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 flex-shrink-0" />
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={handleTitleChange}
              onBlur={handleTitleSubmit}
              onKeyDown={handleTitleKeyDown}
              className="bg-transparent border-none outline-none font-medium text-sm flex-1 min-w-0"
              autoFocus
            />
          ) : (
            <h3 className="font-medium text-sm truncate flex-1 min-w-0">
              {node.title}
            </h3>
          )}
        </div>
        
        <div className="relative">
          <button
            onClick={handleMenuClick}
            className="p-1 hover:bg-black/10 rounded transition-colors"
          >
            <MoreVertical className="w-3 h-3" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-6 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50 min-w-[140px]">
              <button
                onClick={() => {
                  setIsEditing(true)
                  setShowMenu(false)
                }}
                className="w-full px-3 py-1 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              >
                <Edit3 className="w-3 h-3" />
                Edit
              </button>
              <button
                onClick={() => {
                  onConnect(node.id)
                  setShowMenu(false)
                }}
                className="w-full px-3 py-1 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
              >
                <Link className="w-3 h-3" />
                Connect
              </button>
              {onDeepAnalysis && (
                <button
                  onClick={() => {
                    onDeepAnalysis(node)
                    setShowMenu(false)
                  }}
                  className="w-full px-3 py-1 text-left text-sm hover:bg-blue-50 text-blue-600 flex items-center gap-2"
                >
                  <Zap className="w-3 h-3" />
                  Deep Analysis
                </button>
              )}
              <button
                onClick={() => {
                  // Delete node logic would go here
                  setShowMenu(false)
                }}
                className="w-full px-3 py-1 text-left text-sm hover:bg-red-50 text-red-600 flex items-center gap-2"
              >
                <Trash2 className="w-3 h-3" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Node Content */}
      <div className="text-xs text-gray-600 space-y-1">
        {node.metadata?.summary && (
          <p className="line-clamp-2">{node.metadata.summary}</p>
        )}
        {node.metadata?.tags && node.metadata.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {node.metadata.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-1.5 py-0.5 bg-black/10 rounded text-xs"
              >
                {tag}
              </span>
            ))}
            {node.metadata.tags.length > 3 && (
              <span className="px-1.5 py-0.5 bg-black/10 rounded text-xs">
                +{node.metadata.tags.length - 3}
              </span>
            )}
          </div>
        )}
        {node.metadata?.duration && (
          <div className="text-xs opacity-75">
            Duration: {node.metadata.duration}
          </div>
        )}
      </div>

      {/* Connection Points */}
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  )
}

export default CanvasNode
