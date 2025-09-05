'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Sprout, 
  Mic, 
  User, 
  TrendingUp, 
  TrendingDown, 
  Package, 
  Bot,
  Phone,
  Wallet,
  ArrowRight,
  Volume2,
  Home,
  Settings,
  LogOut
} from 'lucide-react'

export default function FarmerDashboard() {
  const router = useRouter()
  const [profile, setProfile] = useState(null)
  const [orders, setOrders] = useState([])
  const [prices, setPrices] = useState({})
  const [nextAction, setNextAction] = useState(null)
  const [loading, setLoading] = useState(true)
  const [voiceActive, setVoiceActive] = useState(false)
  const [showAIAssistant, setShowAIAssistant] = useState(false)
  const [aiResponse, setAiResponse] = useState(null)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [profileRes, ordersRes, pricesRes, actionRes] = await Promise.all([
        fetch('/api/farmer/profile/1'),
        fetch('/api/farmer/orders/1'),
        fetch('/api/market/prices'),
        fetch('/api/farmer/next-action/1')
      ])

      const [profileData, ordersData, pricesData, actionData] = await Promise.all([
        profileRes.json(),
        ordersRes.json(),
        pricesRes.json(),
        actionRes.json()
      ])

      setProfile(profileData)
      setOrders(ordersData)
      setPrices(pricesData)
      setNextAction(actionData)
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVoiceCommand = async () => {
    setVoiceActive(true)
    
    // Mock voice recognition - in real app would use Web Speech API
    setTimeout(async () => {
      const mockCommands = [
        'check my balance',
        'show my orders',
        'what is wheat price today'
      ]
      const randomCommand = mockCommands[Math.floor(Math.random() * mockCommands.length)]
      
      try {
        const response = await fetch('/api/voice/command', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ command: randomCommand })
        })
        
        const data = await response.json()
        
        // Mock text-to-speech
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(data.response)
          speechSynthesis.speak(utterance)
        }
        
        alert(`Voice Command: "${randomCommand}"\nResponse: ${data.response}`)
      } catch (error) {
        console.error('Voice command error:', error)
      } finally {
        setVoiceActive(false)
      }
    }, 2000)
  }

  const handleAIAssistant = async () => {
    setShowAIAssistant(true)
    try {
      const response = await fetch('/api/ai/bargain')
      const data = await response.json()
      setAiResponse(data)
    } catch (error) {
      console.error('AI Assistant error:', error)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800'
      case 'Pending Grading': return 'bg-yellow-100 text-yellow-800'
      case 'Awaiting Payment': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('farmchain_token')
    localStorage.removeItem('farmchain_user')
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-fresh-white flex items-center justify-center">
        <div className="text-center">
          <Sprout className="h-12 w-12 text-farmchain-green mx-auto mb-4 animate-pulse" />
          <p className="text-farmchain-green font-medium">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-fresh-white">
      {/* Mobile Header */}
      <div className="bg-farmchain-green text-white p-4 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sprout className="h-8 w-8" />
            <span className="text-xl font-bold">FarmChain</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleVoiceCommand}
            disabled={voiceActive}
            className="text-white hover:bg-white/20"
          >
            <Mic className={`h-6 w-6 ${voiceActive ? 'animate-pulse text-harvest-yellow' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-4 pb-20">
        {/* Profile Card */}
        {profile && (
          <Card className="bg-white border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-farmchain-green rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-soil-brown">{profile.name}</h2>
                  <p className="text-gray-600">{profile.location}</p>
                  <div className="flex items-center mt-2">
                    <Wallet className="h-4 w-4 text-farmchain-green mr-2" />
                    <span className="text-lg font-semibold text-farmchain-green">{profile.balance}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Next Action Card */}
        {nextAction && (
          <Card className="bg-harvest-yellow/10 border-harvest-yellow/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-soil-brown flex items-center">
                <Bot className="h-5 w-5 mr-2" />
                What to Do Next?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-soil-brown mb-3">{nextAction.action}</p>
              <p className="text-sm text-gray-600 mb-4">{nextAction.description}</p>
              <Button 
                size="sm" 
                className="bg-harvest-yellow text-soil-brown hover:bg-harvest-yellow/90"
                onClick={() => alert('Feature demo: This would schedule a grading appointment')}
              >
                {nextAction.buttonText}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Market Price Card */}
        <Card className="bg-white border-0 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-soil-brown">Market Prices Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(prices).map(([crop, data]) => (
                <div key={crop} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-soil-brown capitalize">{crop}</p>
                    <p className="text-2xl font-bold text-farmchain-green">₹{data.current}</p>
                  </div>
                  <div className="text-right">
                    <div className={`flex items-center ${data.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {data.trend === 'up' ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
                      <span className="font-semibold">{data.change}</span>
                    </div>
                    <p className="text-xs text-gray-500">per quintal</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Bargaining Assistant */}
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-soil-brown flex items-center">
              <Bot className="h-5 w-5 mr-2 text-purple-600" />
              AI Bargaining Assistant
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Get AI-powered price analysis and negotiation help for better deals.
            </p>
            <Button 
              onClick={handleAIAssistant}
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              Check Current Offers
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </CardContent>
        </Card>

        {/* Active Orders Card */}
        <Card className="bg-white border-0 shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-soil-brown flex items-center">
              <Package className="h-5 w-5 mr-2" />
              Active Orders ({orders.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {orders.length > 0 ? (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div key={order.id} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-soil-brown">{order.crop}</p>
                        <p className="text-sm text-gray-600">{order.quantity}</p>
                      </div>
                      <Badge className={getStatusColor(order.status)}>
                        {order.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-farmchain-green">{order.price}</span>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => alert(`Order details: ${order.crop} - ${order.status}`)}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No active orders</p>
                <Button className="mt-4" onClick={() => alert('Feature demo: Create new order')}>
                  Create New Order
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Voice Commands Help */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center mb-2">
              <Volume2 className="h-5 w-5 text-blue-600 mr-2" />
              <p className="font-semibold text-blue-800">Voice Commands</p>
            </div>
            <p className="text-sm text-blue-700">
              Tap the microphone and try: "Check my balance", "Show my orders", or "What is wheat price today"
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="flex justify-around">
          <Button variant="ghost" size="sm" className="flex-1 flex flex-col items-center">
            <Home className="h-5 w-5 mb-1 text-farmchain-green" />
            <span className="text-xs text-farmchain-green">Home</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex-1 flex flex-col items-center" onClick={() => alert('Feature demo: Orders page')}>
            <Package className="h-5 w-5 mb-1 text-gray-600" />
            <span className="text-xs text-gray-600">Orders</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex-1 flex flex-col items-center" onClick={() => alert('Feature demo: Settings page')}>
            <Settings className="h-5 w-5 mb-1 text-gray-600" />
            <span className="text-xs text-gray-600">Settings</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex-1 flex flex-col items-center" onClick={handleLogout}>
            <LogOut className="h-5 w-5 mb-1 text-gray-600" />
            <span className="text-xs text-gray-600">Logout</span>
          </Button>
        </div>
      </div>

      {/* AI Assistant Modal */}
      {showAIAssistant && aiResponse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bot className="h-5 w-5 mr-2 text-purple-600" />
                AI Price Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">FarmChain Price</span>
                    <span className="text-xl font-bold text-farmchain-green">₹{aiResponse.farmchainPrice}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Local Mandi Average</span>
                    <span className="text-xl font-bold text-gray-600">₹{aiResponse.localMandiPrice}</span>
                  </div>
                </div>
                
                <Alert>
                  <Bot className="h-4 w-4" />
                  <AlertDescription>
                    {aiResponse.recommendation}
                  </AlertDescription>
                </Alert>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Confidence Level</span>
                  <Badge className="bg-green-100 text-green-800">{aiResponse.confidence}%</Badge>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    className="flex-1 bg-farmchain-green"
                    onClick={() => {
                      alert('Feature demo: Order accepted!')
                      setShowAIAssistant(false)
                    }}
                  >
                    Accept Offer
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => alert('Feature demo: Negotiation started')}
                  >
                    Negotiate
                  </Button>
                </div>
                
                <Button 
                  variant="ghost" 
                  className="w-full"
                  onClick={() => setShowAIAssistant(false)}
                >
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}