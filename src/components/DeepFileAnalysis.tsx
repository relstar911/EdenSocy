import React, { useState } from 'react'
import { 
  FileText, 
  Brain, 
  Zap, 
  RefreshCw,
  CheckCircle
} from 'lucide-react'
import { FileAnalysisResult, DeepAnalysisConfig } from '../types/ai'
import { Node } from '../types'
import toast from 'react-hot-toast'

interface DeepFileAnalysisProps {
  node: Node
  isOpen: boolean
  onClose: () => void
  onAnalysisComplete: (result: FileAnalysisResult) => void
}

const DeepFileAnalysis: React.FC<DeepFileAnalysisProps> = ({
  node,
  isOpen,
  onClose,
  onAnalysisComplete
}) => {
  const [analysisResult, setAnalysisResult] = useState<FileAnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState('')
  const [config, setConfig] = useState<DeepAnalysisConfig>({
    enableOCR: true,
    enableTranscription: true,
    enableSemanticAnalysis: true,
    enableEntityExtraction: true,
    enableSentimentAnalysis: true,
    enableTopicModeling: true,
    enableCrossReference: true,
    languages: ['en', 'de'],
    confidenceThreshold: 0.7
  })

  const startAnalysis = async () => {
    setIsAnalyzing(true)
    setAnalysisProgress(0)
    
    try {
      // Simulate comprehensive analysis steps
      const steps = [
        { name: 'Extracting content...', duration: 1000 },
        { name: 'Processing OCR...', duration: 2000 },
        { name: 'Generating transcription...', duration: 3000 },
        { name: 'Analyzing semantics...', duration: 2500 },
        { name: 'Extracting entities...', duration: 1500 },
        { name: 'Analyzing sentiment...', duration: 1000 },
        { name: 'Modeling topics...', duration: 2000 },
        { name: 'Finding cross-references...', duration: 1500 }
      ]

      for (let i = 0; i < steps.length; i++) {
        setCurrentStep(steps[i].name)
        await new Promise(resolve => setTimeout(resolve, steps[i].duration))
        setAnalysisProgress(((i + 1) / steps.length) * 100)
      }

      // Generate mock comprehensive analysis result
      const mockResult: FileAnalysisResult = {
        fileId: node.id,
        fileName: node.title,
        fileType: node.type,
        extractedText: generateMockExtractedText(node.type),
        transcript: node.type === 'video' || node.type === 'audio' ? {
          text: "This is a comprehensive transcript of the audio content with detailed timestamps and high confidence scores.",
          timestamps: [
            { start: 0, end: 30, text: "Introduction to the main topic", confidence: 0.95 },
            { start: 30, end: 120, text: "Detailed explanation of key concepts", confidence: 0.92 },
            { start: 120, end: 180, text: "Practical examples and applications", confidence: 0.88 }
          ],
          language: 'en',
          confidence: 0.91
        } : undefined,
        ocrResults: node.type === 'image' || node.type === 'pdf' ? {
          text: "Extracted text from visual content with precise positioning data",
          boundingBoxes: [
            { text: "Main Heading", x: 100, y: 50, width: 200, height: 30, confidence: 0.98 },
            { text: "Body paragraph content", x: 100, y: 100, width: 400, height: 100, confidence: 0.85 }
          ],
          language: 'en'
        } : undefined,
        semanticAnalysis: {
          topics: [
            { name: "Knowledge Management", confidence: 0.89, keywords: ["organization", "structure", "information"] },
            { name: "Visual Learning", confidence: 0.82, keywords: ["visual", "diagram", "representation"] },
            { name: "AI Technology", confidence: 0.76, keywords: ["artificial intelligence", "automation", "analysis"] }
          ],
          entities: [
            { text: "EdenSocy", type: 'ORGANIZATION', confidence: 0.95, startOffset: 0, endOffset: 8 },
            { text: "Machine Learning", type: 'CONCEPT', confidence: 0.88, startOffset: 50, endOffset: 66 }
          ],
          sentiment: {
            overall: 'positive',
            confidence: 0.84,
            emotions: [
              { emotion: 'optimism', confidence: 0.78 },
              { emotion: 'curiosity', confidence: 0.65 }
            ]
          },
          keyPhrases: [
            { phrase: "visual knowledge management", relevance: 0.92 },
            { phrase: "AI-powered analysis", relevance: 0.87 },
            { phrase: "interconnected learning", relevance: 0.81 }
          ]
        },
        crossReferences: [
          {
            targetFileId: 'related_node_1',
            similarity: 0.78,
            commonTopics: ['Knowledge Management', 'Visual Learning'],
            relationshipType: 'complementary'
          }
        ],
        processingTime: 12500,
        confidence: 0.86
      }

      setAnalysisResult(mockResult)
      onAnalysisComplete(mockResult)
      toast.success('Deep analysis completed successfully!')
      
    } catch (error) {
      toast.error('Analysis failed. Please try again.')
      console.error('Analysis error:', error)
    } finally {
      setIsAnalyzing(false)
      setCurrentStep('')
    }
  }

  const generateMockExtractedText = (type: string): string => {
    switch (type) {
      case 'pdf':
        return "This document explores the fundamentals of visual knowledge management systems and their applications in modern learning environments. The integration of AI-powered analysis tools enables users to extract meaningful insights from diverse content types..."
      case 'video':
        return "Video content transcript: Introduction to advanced knowledge organization techniques using visual canvases and mind mapping approaches. Discussion of best practices for information architecture..."
      case 'audio':
        return "Audio transcript: Detailed explanation of semantic analysis techniques and their role in automated content understanding. Coverage of natural language processing applications..."
      case 'image':
        return "Image content analysis: Visual diagram showing the relationship between different knowledge domains. Text elements include headings, labels, and descriptive annotations..."
      default:
        return "Comprehensive text analysis revealing key themes, concepts, and relationships within the content structure."
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Deep File Analysis</h2>
              <p className="text-sm text-gray-600">{node.title}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <FileText className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-80px)]">
          {/* Left Panel - Configuration */}
          <div className="w-1/3 border-r border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Analysis Configuration</h3>
            
            <div className="space-y-4">
              {[
                { key: 'enableOCR', label: 'OCR Text Extraction', desc: 'Extract text from images and PDFs' },
                { key: 'enableTranscription', label: 'Audio Transcription', desc: 'Convert speech to text' },
                { key: 'enableSemanticAnalysis', label: 'Semantic Analysis', desc: 'Understand meaning and context' },
                { key: 'enableEntityExtraction', label: 'Entity Extraction', desc: 'Identify people, places, concepts' },
                { key: 'enableSentimentAnalysis', label: 'Sentiment Analysis', desc: 'Analyze emotional tone' },
                { key: 'enableTopicModeling', label: 'Topic Modeling', desc: 'Discover main themes' },
                { key: 'enableCrossReference', label: 'Cross-Reference', desc: 'Find related content' }
              ].map(({ key, label, desc }) => (
                <label key={key} className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={config[key as keyof DeepAnalysisConfig] as boolean}
                    onChange={(e) => setConfig({
                      ...config,
                      [key]: e.target.checked
                    })}
                    disabled={isAnalyzing}
                    className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 text-sm">{label}</div>
                    <div className="text-xs text-gray-600">{desc}</div>
                  </div>
                </label>
              ))}
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confidence Threshold: {config.confidenceThreshold}
              </label>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.1"
                value={config.confidenceThreshold}
                onChange={(e) => setConfig({
                  ...config,
                  confidenceThreshold: parseFloat(e.target.value)
                })}
                disabled={isAnalyzing}
                className="w-full"
              />
            </div>

            <button
              onClick={startAnalysis}
              disabled={isAnalyzing}
              className="btn-primary w-full mt-6 justify-center"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Start Deep Analysis
                </>
              )}
            </button>
          </div>

          {/* Right Panel - Results */}
          <div className="flex-1 flex flex-col">
            {isAnalyzing && (
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />
                  <span className="font-medium text-gray-900">{currentStep}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${analysisProgress}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  {Math.round(analysisProgress)}% complete
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6">
              {analysisResult ? (
                <AnalysisResults result={analysisResult} />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Ready for Deep Analysis
                    </h3>
                    <p className="text-gray-600">
                      Configure your analysis settings and click "Start Deep Analysis"
                    </p>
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

// Analysis Results Component
const AnalysisResults: React.FC<{ result: FileAnalysisResult }> = ({ result }) => {
  return (
    <div className="space-y-6">
      {/* Overview */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <h3 className="font-semibold text-green-900">Analysis Complete</h3>
        </div>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-green-700">Confidence:</span>
            <span className="font-medium ml-2">{Math.round(result.confidence * 100)}%</span>
          </div>
          <div>
            <span className="text-green-700">Processing Time:</span>
            <span className="font-medium ml-2">{(result.processingTime / 1000).toFixed(1)}s</span>
          </div>
          <div>
            <span className="text-green-700">File Type:</span>
            <span className="font-medium ml-2 capitalize">{result.fileType}</span>
          </div>
        </div>
      </div>

      {/* Extracted Content */}
      {result.extractedText && (
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Extracted Content</h4>
          <div className="bg-gray-50 rounded-lg p-4 text-sm">
            <p className="text-gray-700 leading-relaxed">{result.extractedText}</p>
          </div>
        </div>
      )}

      {/* Semantic Analysis */}
      {result.semanticAnalysis && (
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Semantic Analysis</h4>
          
          {/* Topics */}
          <div className="mb-4">
            <h5 className="text-sm font-medium text-gray-700 mb-2">Topics</h5>
            <div className="flex flex-wrap gap-2">
              {result.semanticAnalysis.topics.map((topic, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {topic.name}
                  <span className="text-xs opacity-75">
                    {Math.round(topic.confidence * 100)}%
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Entities */}
          <div className="mb-4">
            <h5 className="text-sm font-medium text-gray-700 mb-2">Entities</h5>
            <div className="space-y-1">
              {result.semanticAnalysis.entities.map((entity, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="font-medium">{entity.text}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-gray-100 rounded text-xs">
                      {entity.type}
                    </span>
                    <span className="text-gray-500">
                      {Math.round(entity.confidence * 100)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sentiment */}
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">Sentiment</h5>
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                result.semanticAnalysis.sentiment.overall === 'positive' 
                  ? 'bg-green-100 text-green-800'
                  : result.semanticAnalysis.sentiment.overall === 'negative'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {result.semanticAnalysis.sentiment.overall}
              </span>
              <span className="text-sm text-gray-600">
                {Math.round(result.semanticAnalysis.sentiment.confidence * 100)}% confidence
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Cross References */}
      {result.crossReferences && result.crossReferences.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Cross References</h4>
          <div className="space-y-2">
            {result.crossReferences.map((ref, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">Related Content</span>
                  <span className="text-xs text-gray-500">
                    {Math.round(ref.similarity * 100)}% similarity
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {ref.commonTopics.map((topic, i) => (
                    <span key={i} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default DeepFileAnalysis
