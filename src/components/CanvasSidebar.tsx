import React, { useState } from 'react'
import { 
  Youtube, 
  FileText, 
  Image, 
  Mic, 
  Plus,
  Search,
  Filter
} from 'lucide-react'
import { useBoardContext } from '../context/BoardContext'
import FileUpload from './FileUpload'
import NodeList from './NodeList'

const CanvasSidebar: React.FC = () => {
  const { state } = useBoardContext()
  const [activeTab, setActiveTab] = useState<'add' | 'nodes' | 'search'>('add')
  const [searchQuery, setSearchQuery] = useState('')

  const tabs = [
    { id: 'add' as const, label: 'Add Content', icon: Plus },
    { id: 'nodes' as const, label: 'Nodes', icon: FileText },
    { id: 'search' as const, label: 'Search', icon: Search }
  ]

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium transition-colors
                ${activeTab === tab.id 
                  ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }
              `}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden lg:inline">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'add' && <AddContentTab />}
        {activeTab === 'nodes' && <NodesTab />}
        {activeTab === 'search' && <SearchTab searchQuery={searchQuery} setSearchQuery={setSearchQuery} />}
      </div>

      {/* Board Stats */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-xs text-gray-600 space-y-1">
          <div className="flex justify-between">
            <span>Nodes:</span>
            <span className="font-medium">{state.currentBoard?.nodes.length || 0}</span>
          </div>
          <div className="flex justify-between">
            <span>Connections:</span>
            <span className="font-medium">{state.currentBoard?.connections.length || 0}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const AddContentTab: React.FC = () => {
  const { actions } = useBoardContext()

  const contentTypes = [
    {
      type: 'video' as const,
      label: 'Video',
      icon: Youtube,
      description: 'YouTube links or video files',
      color: 'from-red-400 to-pink-500'
    },
    {
      type: 'audio' as const,
      label: 'Audio',
      icon: Mic,
      description: 'Voice notes, podcasts, music',
      color: 'from-orange-400 to-yellow-500'
    },
    {
      type: 'pdf' as const,
      label: 'Document',
      icon: FileText,
      description: 'PDFs, Word docs, text files',
      color: 'from-purple-400 to-indigo-500'
    },
    {
      type: 'image' as const,
      label: 'Image',
      icon: Image,
      description: 'Photos, diagrams, screenshots',
      color: 'from-cyan-400 to-blue-500'
    }
  ]

  const handleAddContent = (type: string) => {
    const x = Math.random() * 300 + 100
    const y = Math.random() * 200 + 100

    switch (type) {
      case 'video':
        actions.addNode({
          type: 'video',
          title: 'New Video',
          content: 'Add a YouTube URL or upload a video file',
          x,
          y,
          width: 250,
          height: 150
        })
        break
      case 'audio':
        actions.addNode({
          type: 'audio',
          title: 'New Audio',
          content: 'Upload an audio file or record a voice note',
          x,
          y,
          width: 250,
          height: 120
        })
        break
      case 'pdf':
        actions.addNode({
          type: 'pdf',
          title: 'New Document',
          content: 'Upload a PDF or document file',
          x,
          y,
          width: 250,
          height: 150
        })
        break
      case 'image':
        actions.addNode({
          type: 'image',
          title: 'New Image',
          content: 'Upload an image or screenshot',
          x,
          y,
          width: 200,
          height: 200
        })
        break
    }
  }

  return (
    <div className="p-4 space-y-4">
      <div>
        <h3 className="font-medium text-gray-900 mb-3">Add Content</h3>
        <div className="space-y-2">
          {contentTypes.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.type}
                onClick={() => handleAddContent(item.type)}
                className="w-full p-3 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{item.label}</div>
                    <div className="text-xs text-gray-600">{item.description}</div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4">
        <h3 className="font-medium text-gray-900 mb-3">Upload Files</h3>
        <FileUpload />
      </div>
    </div>
  )
}

const NodesTab: React.FC = () => {
  const { state } = useBoardContext()

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-gray-900">Board Nodes</h3>
        <button className="p-1 hover:bg-gray-100 rounded">
          <Filter className="w-4 h-4 text-gray-600" />
        </button>
      </div>
      
      <NodeList nodes={state.currentBoard?.nodes || []} />
    </div>
  )
}

const SearchTab: React.FC<{
  searchQuery: string
  setSearchQuery: (query: string) => void
}> = ({ searchQuery, setSearchQuery }) => {
  const { state } = useBoardContext()

  const filteredNodes = state.currentBoard?.nodes.filter(node =>
    node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    node.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    node.metadata?.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  ) || []

  return (
    <div className="p-4">
      <div className="mb-4">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search nodes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {searchQuery && (
        <div>
          <div className="text-sm text-gray-600 mb-3">
            {filteredNodes.length} result{filteredNodes.length !== 1 ? 's' : ''} found
          </div>
          <NodeList nodes={filteredNodes} />
        </div>
      )}

      {!searchQuery && (
        <div className="text-center text-gray-500 py-8">
          <Search className="w-8 h-8 text-gray-300 mx-auto mb-2" />
          <p className="text-sm">Search your nodes and content</p>
        </div>
      )}
    </div>
  )
}

export default CanvasSidebar
