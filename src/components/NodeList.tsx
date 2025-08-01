import React from 'react'
import { Node } from '../types'
import { 
  Play, 
  Mic, 
  FileText, 
  Image, 
  Brain, 
  Type,
  Clock,
  Tag
} from 'lucide-react'
import { useBoardContext } from '../context/BoardContext'

interface NodeListProps {
  nodes: Node[]
}

const NodeList: React.FC<NodeListProps> = ({ nodes }) => {
  const { actions, state } = useBoardContext()

  const getNodeIcon = (type: Node['type']) => {
    switch (type) {
      case 'video': return Play
      case 'audio': return Mic
      case 'pdf': return FileText
      case 'image': return Image
      case 'ai-summary': return Brain
      case 'text': return Type
      default: return Type
    }
  }

  const getNodeColor = (type: Node['type']) => {
    switch (type) {
      case 'video': return 'text-red-600 bg-red-100'
      case 'audio': return 'text-orange-600 bg-orange-100'
      case 'pdf': return 'text-purple-600 bg-purple-100'
      case 'image': return 'text-cyan-600 bg-cyan-100'
      case 'ai-summary': return 'text-green-600 bg-green-100'
      case 'text': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const handleNodeClick = (node: Node) => {
    actions.selectNodes([node.id])
    actions.updateViewport({
      ...state.viewport,
      x: -node.x + window.innerWidth / 2,
      y: -node.y + window.innerHeight / 2,
    })
  }

  const formatDate = (date: Date) => {
    return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(
      Math.ceil((date.getTime() - Date.now()) / (1000 * 60 * 60 * 24)),
      'day'
    )
  }

  if (nodes.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
        <p className="text-sm">No nodes found</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {nodes.map((node) => {
        const Icon = getNodeIcon(node.type)
        const colorClass = getNodeColor(node.type)
        
        return (
          <div
            key={node.id}
            onClick={() => handleNodeClick(node)}
            className="p-3 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer group"
          >
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                <Icon className="w-4 h-4" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 truncate group-hover:text-primary-600 transition-colors">
                  {node.title}
                </h4>
                
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                  {node.content}
                </p>
                
                {node.metadata?.tags && node.metadata.tags.length > 0 && (
                  <div className="flex items-center gap-1 mt-2">
                    <Tag className="w-3 h-3 text-gray-400" />
                    <div className="flex flex-wrap gap-1">
                      {node.metadata.tags.slice(0, 2).map((tag, index) => (
                        <span
                          key={index}
                          className="inline-block px-2 py-0.5 bg-gray-100 text-xs rounded-full text-gray-600"
                        >
                          {tag}
                        </span>
                      ))}
                      {node.metadata.tags.length > 2 && (
                        <span className="text-xs text-gray-500">
                          +{node.metadata.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{formatDate(node.updatedAt)}</span>
                  
                  {node.metadata?.duration && (
                    <>
                      <span>•</span>
                      <span>
                        {Math.floor(node.metadata.duration / 60)}:
                        {(node.metadata.duration % 60).toString().padStart(2, '0')}
                      </span>
                    </>
                  )}
                  
                  {node.metadata?.fileSize && (
                    <>
                      <span>•</span>
                      <span>
                        {(node.metadata.fileSize / 1024 / 1024).toFixed(1)} MB
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default NodeList
