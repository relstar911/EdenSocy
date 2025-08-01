import React, { createContext, useContext, useReducer } from 'react'
import { Board, Node, Connection, CanvasViewport } from '../types'
import { v4 as uuidv4 } from 'uuid'

interface BoardState {
  currentBoard: Board | null
  boards: Board[]
  selectedNodes: string[]
  viewport: CanvasViewport
  isLoading: boolean
  error: string | null
}

type BoardAction =
  | { type: 'SET_CURRENT_BOARD'; payload: Board }
  | { type: 'ADD_NODE'; payload: Node }
  | { type: 'UPDATE_NODE'; payload: { id: string; updates: Partial<Node> } }
  | { type: 'DELETE_NODE'; payload: string }
  | { type: 'ADD_CONNECTION'; payload: Connection }
  | { type: 'DELETE_CONNECTION'; payload: string }
  | { type: 'SELECT_NODES'; payload: string[] }
  | { type: 'UPDATE_VIEWPORT'; payload: CanvasViewport }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'LOAD_BOARDS'; payload: Board[] }

const initialState: BoardState = {
  currentBoard: null,
  boards: [],
  selectedNodes: [],
  viewport: { x: 0, y: 0, zoom: 1 },
  isLoading: false,
  error: null
}

const boardReducer = (state: BoardState, action: BoardAction): BoardState => {
  switch (action.type) {
    case 'SET_CURRENT_BOARD':
      return { ...state, currentBoard: action.payload }
    
    case 'ADD_NODE':
      if (!state.currentBoard) return state
      return {
        ...state,
        currentBoard: {
          ...state.currentBoard,
          nodes: [...state.currentBoard.nodes, action.payload],
          updatedAt: new Date()
        }
      }
    
    case 'UPDATE_NODE':
      if (!state.currentBoard) return state
      return {
        ...state,
        currentBoard: {
          ...state.currentBoard,
          nodes: state.currentBoard.nodes.map(node =>
            node.id === action.payload.id
              ? { ...node, ...action.payload.updates, updatedAt: new Date() }
              : node
          ),
          updatedAt: new Date()
        }
      }
    
    case 'DELETE_NODE':
      if (!state.currentBoard) return state
      return {
        ...state,
        currentBoard: {
          ...state.currentBoard,
          nodes: state.currentBoard.nodes.filter(node => node.id !== action.payload),
          connections: state.currentBoard.connections.filter(
            conn => conn.from !== action.payload && conn.to !== action.payload
          ),
          updatedAt: new Date()
        },
        selectedNodes: state.selectedNodes.filter(id => id !== action.payload)
      }
    
    case 'ADD_CONNECTION':
      if (!state.currentBoard) return state
      return {
        ...state,
        currentBoard: {
          ...state.currentBoard,
          connections: [...state.currentBoard.connections, action.payload],
          updatedAt: new Date()
        }
      }
    
    case 'DELETE_CONNECTION':
      if (!state.currentBoard) return state
      return {
        ...state,
        currentBoard: {
          ...state.currentBoard,
          connections: state.currentBoard.connections.filter(
            conn => conn.id !== action.payload
          ),
          updatedAt: new Date()
        }
      }
    
    case 'SELECT_NODES':
      return { ...state, selectedNodes: action.payload }
    
    case 'UPDATE_VIEWPORT':
      return { ...state, viewport: action.payload }
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    
    case 'LOAD_BOARDS':
      return { ...state, boards: action.payload }
    
    default:
      return state
  }
}

const BoardContext = createContext<{
  state: BoardState
  dispatch: React.Dispatch<BoardAction>
  actions: {
    createBoard: (name: string, description?: string) => Board
    addNode: (node: Omit<Node, 'id' | 'createdAt' | 'updatedAt'>) => void
    updateNode: (id: string, updates: Partial<Node>) => void
    deleteNode: (id: string) => void
    addConnection: (from: string, to: string, type?: Connection['type']) => void
    deleteConnection: (id: string) => void
    selectNodes: (ids: string[]) => void
    updateViewport: (viewport: CanvasViewport) => void
  }
} | null>(null)

export const BoardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(boardReducer, initialState)

  const actions = {
    createBoard: (name: string, description?: string): Board => {
      const newBoard: Board = {
        id: uuidv4(),
        name,
        description,
        nodes: [],
        connections: [],
        settings: {
          backgroundColor: '#ffffff',
          gridEnabled: true,
          snapToGrid: false,
          gridSize: 20
        },
        collaborators: [],
        isPublic: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
      dispatch({ type: 'SET_CURRENT_BOARD', payload: newBoard })
      return newBoard
    },

    addNode: (nodeData: Omit<Node, 'id' | 'createdAt' | 'updatedAt'>) => {
      const newNode: Node = {
        ...nodeData,
        id: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date()
      }
      dispatch({ type: 'ADD_NODE', payload: newNode })
    },

    updateNode: (id: string, updates: Partial<Node>) => {
      dispatch({ type: 'UPDATE_NODE', payload: { id, updates } })
    },

    deleteNode: (id: string) => {
      dispatch({ type: 'DELETE_NODE', payload: id })
    },

    addConnection: (from: string, to: string, type: Connection['type'] = 'relation') => {
      const newConnection: Connection = {
        id: uuidv4(),
        from,
        to,
        type
      }
      dispatch({ type: 'ADD_CONNECTION', payload: newConnection })
    },

    deleteConnection: (id: string) => {
      dispatch({ type: 'DELETE_CONNECTION', payload: id })
    },

    selectNodes: (ids: string[]) => {
      dispatch({ type: 'SELECT_NODES', payload: ids })
    },

    updateViewport: (viewport: CanvasViewport) => {
      dispatch({ type: 'UPDATE_VIEWPORT', payload: viewport })
    }
  }

  return (
    <BoardContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </BoardContext.Provider>
  )
}

export const useBoardContext = () => {
  const context = useContext(BoardContext)
  if (!context) {
    throw new Error('useBoardContext must be used within a BoardProvider')
  }
  return context
}
