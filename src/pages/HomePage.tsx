import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Sparkles, 
  Brain, 
  Users, 
  Zap, 
  ArrowRight, 
  Play,
  FileText,
  Image,
  Mic
} from 'lucide-react'

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="container mx-auto px-6 py-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-display font-bold text-gray-900">EdenSocy</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/onboarding" className="text-gray-600 hover:text-gray-900 font-medium">
              Demo
            </Link>
            <Link to="/canvas" className="btn-primary">
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 mb-6">
            Your ideas.{' '}
            <span className="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">
              Visually grown.
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Transform your content into visual mind maps with AI-powered analysis. 
            Import videos, documents, and audio to create connected knowledge gardens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/canvas" className="btn-primary text-lg px-8 py-4">
              Start Creating
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/onboarding" className="btn-secondary text-lg px-8 py-4">
              <Play className="w-5 h-5" />
              Watch Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
            Everything you need to grow ideas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From content import to AI analysis to visual connections - all in one beautiful canvas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="card text-center group hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Video Import</h3>
            <p className="text-gray-600 text-sm">
              Import YouTube videos or upload your own content for AI analysis
            </p>
          </div>

          <div className="card text-center group hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Mic className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Audio Analysis</h3>
            <p className="text-gray-600 text-sm">
              Voice notes and podcasts automatically transcribed and summarized
            </p>
          </div>

          <div className="card text-center group hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Document Processing</h3>
            <p className="text-gray-600 text-sm">
              PDFs and documents analyzed for key insights and connections
            </p>
          </div>

          <div className="card text-center group hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Image className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Visual Content</h3>
            <p className="text-gray-600 text-sm">
              Images and diagrams integrated into your knowledge canvas
            </p>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-display font-semibold text-gray-900 mb-4">
              AI-Powered Analysis
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Every piece of content is automatically analyzed for key takeaways, 
              topics, and connections. Get instant summaries and insights.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-display font-semibold text-gray-900 mb-4">
              Visual Mind Mapping
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Connect ideas visually with our intuitive canvas. Create knowledge 
              trees that help you see the bigger picture.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-display font-semibold text-gray-900 mb-4">
              Real-time Collaboration
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Work together with your team in real-time. Share boards and 
              build knowledge collectively.
            </p>
          </div>
        </div>
      </section>

      {/* Prompt Agent Feature */}
      <section className="container mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-3xl p-12 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-display font-bold mb-4">
              Contextual AI Assistant
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Ask questions about your content and get AI-generated articles, tweets, 
              scripts, and summaries based on everything in your canvas.
            </p>
            <Link to="/canvas" className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-green-50 transition-colors">
              Try the AI Assistant
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-gray-600">Start free, upgrade when you need more power</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="card text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Free</h3>
            <div className="text-3xl font-bold text-gray-900 mb-4">$0</div>
            <ul className="text-gray-600 space-y-2 mb-6">
              <li>1 active board</li>
              <li>1 video import</li>
              <li>Basic AI summarization</li>
              <li>Community support</li>
            </ul>
            <Link to="/canvas" className="btn-secondary w-full justify-center">
              Get Started
            </Link>
          </div>

          <div className="card text-center border-2 border-green-500 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium">
              Popular
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Pro</h3>
            <div className="text-3xl font-bold text-gray-900 mb-4">$20<span className="text-lg text-gray-600">/month</span></div>
            <ul className="text-gray-600 space-y-2 mb-6">
              <li>Unlimited boards</li>
              <li>2,500 AI credits</li>
              <li>Advanced analysis</li>
              <li>Priority support</li>
              <li>Export features</li>
            </ul>
            <Link to="/canvas" className="btn-primary w-full justify-center">
              Start Pro Trial
            </Link>
          </div>

          <div className="card text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Business</h3>
            <div className="text-3xl font-bold text-gray-900 mb-4">Custom</div>
            <ul className="text-gray-600 space-y-2 mb-6">
              <li>Team collaboration</li>
              <li>Custom limits</li>
              <li>API access</li>
              <li>Dedicated support</li>
              <li>Custom integrations</li>
            </ul>
            <button className="btn-secondary w-full justify-center">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 border-t border-gray-200">
        <div className="text-center text-gray-600">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-display font-semibold text-gray-900">EdenSocy</span>
          </div>
          <p>&copy; 2024 EdenSocy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
