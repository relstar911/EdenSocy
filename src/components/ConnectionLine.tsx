import React from 'react'
import { Connection, Node } from '../types'

interface ConnectionLineProps {
  connection: Connection
  nodes: Node[]
}

const ConnectionLine: React.FC<ConnectionLineProps> = ({ connection, nodes }) => {
  const fromNode = nodes.find(n => n.id === connection.from)
  const toNode = nodes.find(n => n.id === connection.to)

  if (!fromNode || !toNode) return null

  const fromX = fromNode.x + (fromNode.width || 200) / 2
  const fromY = fromNode.y + (fromNode.height || 100) / 2
  const toX = toNode.x + (toNode.width || 200) / 2
  const toY = toNode.y + (toNode.height || 100) / 2

  // Calculate control points for curved line
  const controlPointOffset = Math.abs(toX - fromX) * 0.5
  const controlPoint1X = fromX + controlPointOffset
  const controlPoint1Y = fromY
  const controlPoint2X = toX - controlPointOffset
  const controlPoint2Y = toY

  const pathData = `M ${fromX} ${fromY} C ${controlPoint1X} ${controlPoint1Y}, ${controlPoint2X} ${controlPoint2Y}, ${toX} ${toY}`

  const getConnectionColor = () => {
    switch (connection.type) {
      case 'relation': return '#22c55e'
      case 'flow': return '#3b82f6'
      case 'reference': return '#8b5cf6'
      default: return '#22c55e'
    }
  }

  return (
    <g>
      <path
        d={pathData}
        stroke={connection.style?.color || getConnectionColor()}
        strokeWidth={connection.style?.width || 2}
        fill="none"
        strokeDasharray={connection.style?.dashArray}
        markerEnd="url(#arrowhead)"
        className="connection-line hover:stroke-width-3 cursor-pointer"
      />
      
      {connection.label && (
        <text
          x={(fromX + toX) / 2}
          y={(fromY + toY) / 2 - 5}
          textAnchor="middle"
          className="text-xs fill-gray-600 pointer-events-none"
          style={{ fontSize: '10px' }}
        >
          {connection.label}
        </text>
      )}
    </g>
  )
}

export default ConnectionLine
