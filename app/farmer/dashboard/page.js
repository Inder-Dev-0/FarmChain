'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Sprout,
  Mic,
  User,
  TrendingUp,
  TrendingDown,
  Package,
  Bot,
  Wallet,
  ArrowRight,
  Home,
  Settings,
  LogOut,
  Camera,
  Play,
  Star,
  CheckCircle,
  Clock,
  AlertCircle,
  PhoneCall,
  MessageCircle
} from 'lucide-react'
import { LoadingState, ErrorState } from '@/components/ui/loading-state'
import {
  mockFarmerProfile,
  mockFarmerOrders,
  mockMarketPrices,
  mockNextAction,
  mockAIResponse,
  simulateApiCall,
  getStatusIcon,
  getStatusColor
} from '@/lib/mockData'

/**
 * FarmerDashboard component - Main dashboard page for farmers in FarmChain application
 * Displays farmer profile, market prices, orders, and AI-powered features
 * Includes voice command functionality and Hindi language support for rural farmers
 */
export default function FarmerDashboard() {
  const router = useRouter()
  const [profile, setProfile] = useState(null)
  const [orders, setOrders] = useState([])
  const [prices, setPrices] = useState({})
  const [nextAction, setNextAction] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [voiceActive, setVoiceActive] = useState(false)
  const [showAIAssistant, setShowAIAssistant] = useState(false)
  const [aiResponse, setAiResponse] = useState(null)

  useEffect(() => {
    loadDashboardData()
  }, [])

  /**
   * loadDashboardData - Asynchronous function to fetch and set mock dashboard data for farmers
   * Simulates API calls using Promise.all for parallel data fetching
   * Handles loading states and errors appropriately
   */
  const loadDashboardData = async () => {
    try {
      setError(null)
      // Simulate API calls with mock data using Promise.all for efficiency
      const [profileData, ordersData, pricesData, actionData] = await Promise.all([
        simulateApiCall(mockFarmerProfile),
        simulateApiCall(mockFarmerOrders),
        simulateApiCall(mockMarketPrices),
        simulateApiCall(mockNextAction)
      ])

      setProfile(profileData)
      setOrders(ordersData)
      setPrices(pricesData)
      setNextAction(actionData)
    } catch (error) {
      console.error('Error loading dashboard:', error)
      setError('Failed to load dashboard data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  /**
   * handleVoiceCommand - Simulates voice command functionality for farmers
   * Supports Hindi voice commands with text-to-speech responses
   * Demonstrates potential integration with speech recognition APIs
   */
  const handleVoiceCommand = async () => {
    setVoiceActive(true)
    
    try {
      const mockCommands = [
        'मेरा बैलेंस देखो',
        'गेहूं का भाव क्या है',
        'मेरे ऑर्डर दिखाओ'
      ]
      const randomCommand = mockCommands[Math.floor(Math.random() * mockCommands.length)]
      
      // Simulate API call with delay for realistic voice processing
      await simulateApiCall(null, 1500)
      
      // Mock responses based on command in Hindi
      const mockResponses = {
        'मेरा बैलेंस देखो': `आपका बैलेंस ₹${mockFarmerProfile.balance} है`,
        'गेहूं का भाव क्या है': `गेहूं का भाव ₹${mockMarketPrices.wheat.current} प्रति क्विंटल है`,
        'मेरे ऑर्डर दिखाओ': `आपके ${mockFarmerOrders.length} ऑर्डर हैं`
      }
      
      const response = mockResponses[randomCommand] || 'मैं आपकी मदद कर सकता हूं'
      
      // Mock text-to-speech using Web Speech API for Hindi responses
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(response)
        utterance.lang = 'hi-IN'
        speechSynthesis.speak(utterance)
      }
      
      alert(`🎤 आपने कहा: "${randomCommand}"\n📢 जवाब: ${response}`)
    } catch (error) {
      console.error('Voice command error:', error)
      alert('Voice command failed. Please try again.')
    } finally {
      setVoiceActive(false)
    }
  }

  /**
   * handleAIAssistant - Simulates AI-powered bargaining assistant feature
   * Fetches mock AI response data and displays price comparison modal
   */
  const handleAIAssistant = async () => {
    setShowAIAssistant(true)
    try {
      // Simulate AI bargain API call with mock data
      const data = await simulateApiCall(mockAIResponse)
      setAiResponse(data)
    } catch (error) {
      console.error('AI Assistant error:', error)
      alert('Failed to load AI assistant. Please try again.')
    }
  }


  /**
   * handleLogout - Clears user authentication data and redirects to home page
   * Removes farmchain_token and farmchain_user from localStorage
   * Uses Next.js router for navigation
   */
  const handleLogout = () => {
    localStorage.removeItem('farmchain_token')
    localStorage.removeItem('farmchain_user')
    router.push('/')
  }

  // Display loading state with Hindi message while data is being fetched
  if (loading) {
    return <LoadingState message="आपका डैशबोर्ड लोड हो रहा है..." icon="sprout" />
  }

  // Display error state with Hindi title if data fetching fails
  if (error) {
    return <ErrorState error={error} onRetry={loadDashboardData} title="त्रुटि" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header with Voice Control */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-4 sticky top-0 z-40 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <Sprout className="h-8 w-8 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold">FarmChain</div>
              <div className="text-xs opacity-80">किसान डैशबोर्ड</div>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="lg"
            onClick={handleVoiceCommand}
            disabled={voiceActive}
            className={`relative p-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full ${voiceActive ? 'animate-pulse scale-110' : ''}`}
          >
            <Mic className={`h-8 w-8 text-white ${voiceActive ? 'animate-bounce' : ''}`} />
            {voiceActive && (
              <div className="absolute inset-0 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
            )}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6 pb-24">
        {/* Profile Card - Visual Heavy */}
        {profile && (
          <Card className="relative overflow-hidden bg-gradient-to-r from-white to-green-50 border-0 shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-200 to-transparent rounded-bl-full opacity-50"></div>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                    <User className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                    <Star className="h-3 w-3 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
                  <p className="text-gray-600 flex items-center mt-1">
                    📍 {profile.location}
                  </p>
                  <div className="flex items-center mt-3 space-x-4">
                    <div className="flex items-center bg-green-100 px-4 py-2 rounded-full">
                      <Wallet className="h-5 w-5 text-green-600 mr-2" />
                      <span className="text-xl font-bold text-green-700">{profile.balance}</span>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800 px-3 py-1">
                      Premium Member
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* What to Do Next - Action Card */}
        {nextAction && (
          <Card className="relative overflow-hidden bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 shadow-lg">
            <div className="absolute top-0 right-0 text-6xl opacity-20">🚀</div>
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl shadow-lg">
                  <Bot className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    🎯 अगला काम
                  </h3>
                  <p className="text-gray-700 text-lg mb-2">{nextAction.action}</p>
                  <p className="text-gray-600 text-sm mb-4">{nextAction.description}</p>
                  <Button 
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-lg"
                    onClick={() => alert('✅ यह फीचर आपको grading schedule करने में मदद करेगा!')}
                  >
                    {nextAction.buttonText}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Market Prices - Visual Price Cards */}
        <Card className="bg-white border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                📊 आज के भाव
              </h3>
              <Badge className="bg-blue-100 text-blue-800 px-4 py-2">Live</Badge>
            </div>
            
            <div className="grid gap-4">
              {Object.entries(prices).map(([crop, data]) => (
                <div key={crop} className="relative overflow-hidden rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-200 p-4 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-4xl">
                        {crop === 'wheat' ? '🌾' : crop === 'rice' ? '🍚' : '🌽'}
                      </div>
                      <div>
                        <p className="font-bold text-lg text-gray-800 capitalize">{crop === 'wheat' ? 'गेहूं' : crop === 'rice' ? 'चावल' : 'मक्का'}</p>
                        <p className="text-3xl font-bold text-green-600">₹{data.current}</p>
                        <p className="text-xs text-gray-500">प्रति क्विंटल</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`flex items-center px-3 py-1 rounded-full ${data.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {data.trend === 'up' ? 
                          <TrendingUp className="h-4 w-4 mr-1" /> : 
                          <TrendingDown className="h-4 w-4 mr-1" />
                        }
                        <span className="font-bold text-lg">{data.change}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">कल से</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Bargaining Assistant - Premium Feature */}
        <Card className="relative overflow-hidden bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 shadow-xl">
          <div className="absolute top-0 right-0 text-8xl opacity-10">🤖</div>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg">
                <Bot className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">🧠 AI मदद</h3>
                <p className="text-gray-600">सबसे अच्छे दाम पाएं</p>
              </div>
            </div>
            
            <p className="text-gray-700 mb-6">
              AI आपको बेस्ट प्राइस दिलाने और बारगेनिंग में मदद करेगा। 95% सफलता दर!
            </p>
            
            <Button 
              onClick={handleAIAssistant}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg py-4 shadow-lg"
            >
              <Bot className="mr-3 h-6 w-6" />
              🎯 बेस्ट ऑफर चेक करें
            </Button>
          </CardContent>
        </Card>

        {/* Active Orders - Visual Status Cards */}
        <Card className="bg-white border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                📦 मेरे ऑर्डर ({orders.length})
              </h3>
              <Button 
                size="sm" 
                className="bg-green-600 hover:bg-green-700"
                onClick={() => alert('🆕 नया ऑर्डर बनाने का फीचर जल्दी आ रहा है!')}
              >
                + नया ऑर्डर
              </Button>
            </div>
            
            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order.id} className="relative overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="text-3xl">
                            {order.crop === 'Wheat' ? '🌾' : order.crop === 'Rice' ? '🍚' : '🌽'}
                          </div>
                          <div>
                            <p className="font-bold text-lg text-gray-800">{order.crop}</p>
                            <p className="text-gray-600">{order.quantity}</p>
                          </div>
                        </div>
                        
                        <Badge className={`${getStatusColor(order.status)} border px-3 py-1 flex items-center space-x-1`}>
                          {getStatusIcon(order.status)}
                          <span>{order.status === 'Completed' ? '✅ पूरा' : 
                                order.status === 'Pending Grading' ? '⏳ ग्रेडिंग पेंडिंग' : 
                                '💰 पेमेंट इंतज़ार'}</span>
                        </Badge>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-green-600">{order.price}</span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="flex items-center space-x-2"
                          onClick={() => alert(`📋 ऑर्डर डिटेल्स: ${order.crop} - ${order.status}`)}
                        >
                          <span>देखें</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📦</div>
                <p className="text-gray-600 text-lg mb-6">अभी तक कोई ऑर्डर नहीं है</p>
                <Button 
                  className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3"
                  onClick={() => alert('🚀 पहला ऑर्डर बनाएं!')}
                >
                  पहला ऑर्डर बनाएं
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Voice Commands Help - Visual Guide */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
                <Mic className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800">🎤 Voice Commands</h3>
                <p className="text-gray-600">बोलकर इस्तेमाल करें</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center space-x-3 bg-white/60 p-3 rounded-lg">
                <span className="text-2xl">💰</span>
                <span className="text-gray-700">"मेरा बैलेंस देखो"</span>
              </div>
              <div className="flex items-center space-x-3 bg-white/60 p-3 rounded-lg">
                <span className="text-2xl">📊</span>
                <span className="text-gray-700">"गेहूं का भाव क्या है"</span>
              </div>
              <div className="flex items-center space-x-3 bg-white/60 p-3 rounded-lg">
                <span className="text-2xl">📦</span>
                <span className="text-gray-700">"मेरे ऑर्डर दिखाओ"</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button 
            className="h-20 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white shadow-lg flex flex-col items-center space-y-2"
            onClick={() => alert('📞 सपोर्ट टीम से बात करें!')}
          >
            <PhoneCall className="h-6 w-6" />
            <span>सपोर्ट कॉल</span>
          </Button>
          
          <Button 
            className="h-20 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg flex flex-col items-center space-y-2"
            onClick={() => alert('💬 WhatsApp पर मदद मिलेगी!')}
          >
            <MessageCircle className="h-6 w-6" />
            <span>WhatsApp मदद</span>
          </Button>
        </div>
      </div>

      {/* Bottom Navigation - Visual Icons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 p-4 shadow-lg">
        <div className="flex justify-around items-center">
          <Button variant="ghost" className="flex flex-col items-center space-y-1 text-green-600">
            <div className="p-2 bg-green-100 rounded-lg">
              <Home className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium">Home</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex flex-col items-center space-y-1 text-gray-600"
            onClick={() => alert('📦 ऑर्डर पेज जल्दी आएगा!')}
          >
            <div className="p-2 bg-gray-100 rounded-lg">
              <Package className="h-6 w-6" />
            </div>
            <span className="text-xs">Orders</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex flex-col items-center space-y-1 text-gray-600"
            onClick={() => alert('⚙️ सेटिंग्स पेज जल्दी आएगा!')}
          >
            <div className="p-2 bg-gray-100 rounded-lg">
              <Settings className="h-6 w-6" />
            </div>
            <span className="text-xs">Settings</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex flex-col items-center space-y-1 text-red-600"
            onClick={handleLogout}
          >
            <div className="p-2 bg-red-100 rounded-lg">
              <LogOut className="h-6 w-6" />
            </div>
            <span className="text-xs">Logout</span>
          </Button>
        </div>
      </div>

      {/* AI Assistant Modal - Enhanced Visual */}
      {showAIAssistant && aiResponse && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Bot className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">🧠 AI Price Analysis</h3>
                  <p className="opacity-90">सबसे अच्छा deal मिला!</p>
                </div>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="space-y-6">
                {/* Price Comparison Visual */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border-2 border-green-200">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-green-100 p-4 rounded-lg">
                      <div className="text-sm text-green-600 mb-1">🚀 FarmChain Price</div>
                      <div className="text-3xl font-bold text-green-700">₹{aiResponse.farmchainPrice}</div>
                    </div>
                    <div className="bg-gray-100 p-4 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">📍 Local Mandi</div>
                      <div className="text-3xl font-bold text-gray-700">₹{aiResponse.localMandiPrice}</div>
                    </div>
                  </div>
                  
                  <div className="text-center mt-4">
                    <div className="text-2xl font-bold text-green-600">
                      ₹{aiResponse.farmchainPrice - aiResponse.localMandiPrice} ज्यादा! 🎉
                    </div>
                    <div className="text-sm text-gray-600">
                      {Math.round(((aiResponse.farmchainPrice - aiResponse.localMandiPrice) / aiResponse.localMandiPrice) * 100)}% बेहतर returns
                    </div>
                  </div>
                </div>
                
                {/* AI Recommendation */}
                <div className="bg-yellow-50 border-2 border-yellow-200 p-4 rounded-xl">
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">🤖</div>
                    <div>
                      <p className="font-semibold text-gray-800 mb-2">AI की सलाह:</p>
                      <p className="text-gray-700">{aiResponse.recommendation}</p>
                    </div>
                  </div>
                </div>
                
                {/* Confidence Level */}
                <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg">
                  <span className="text-gray-700">Confidence Level</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-500 rounded-full"
                        style={{width: `${aiResponse.confidence}%`}}
                      ></div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">{aiResponse.confidence}%</Badge>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4"
                    onClick={() => {
                      alert('🎉 ऑफर accept हो गया! आपको जल्दी पेमेंट मिलेगा।')
                      setShowAIAssistant(false)
                    }}
                  >
                    ✅ ऑफर Accept करें
                  </Button>
                  <Button 
                    variant="outline" 
                    className="py-4 border-2"
                    onClick={() => alert('🤝 Negotiation शुरू हो गई!')}
                  >
                    🤝 Negotiate करें
                  </Button>
                </div>
                
                <Button 
                  variant="ghost" 
                  className="w-full"
                  onClick={() => setShowAIAssistant(false)}
                >
                  बंद करें
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}