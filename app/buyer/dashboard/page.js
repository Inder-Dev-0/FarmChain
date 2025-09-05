'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Sprout,
  BarChart3,
  Package,
  TrendingUp,
  Users,
  DollarSign,
  ShoppingCart,
  MapPin,
  Settings,
  LogOut,
  Plus,
  Search,
  Filter,
  Star,
  CheckCircle,
  Clock,
  Truck,
  Award,
  Target,
  Activity,
  PieChart,
  LineChart,
  Bell,
  Calendar,
  Eye,
  User
} from 'lucide-react'

export default function BuyerDashboard() {
  const router = useRouter()
  const [metrics, setMetrics] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [metricsRes, ordersRes] = await Promise.all([
        fetch('/api/buyer/metrics'),
        fetch('/api/buyer/recent-orders')
      ])

      const [metricsData, ordersData] = await Promise.all([
        metricsRes.json(),
        ordersRes.json()
      ])

      setMetrics(metricsData)
      setRecentOrders(ordersData)
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered': return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'In Transit': return <Truck className="h-5 w-5 text-blue-600" />
      case 'Processing': return <Clock className="h-5 w-5 text-yellow-600" />
      default: return <Package className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-800 border-green-200'
      case 'In Transit': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Processing': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('farmchain_token')
    localStorage.removeItem('farmchain_user')
    router.push('/')
  }

  const MetricCard = ({ icon: Icon, title, value, change, color, bgColor }) => (
    <Card className={`relative overflow-hidden ${bgColor} border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
            <p className="text-3xl font-bold text-gray-800">{value}</p>
            {change && (
              <p className={`text-sm mt-2 flex items-center ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                <TrendingUp className="h-4 w-4 mr-1" />
                {change} from last month
              </p>
            )}
          </div>
          <div className={`p-4 ${color} rounded-full shadow-lg`}>
            <Icon className="h-8 w-8 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const mockChartData = [
    { month: 'Jan', wheat: 45, rice: 32, maize: 18 },
    { month: 'Feb', wheat: 52, rice: 38, maize: 22 },
    { month: 'Mar', wheat: 48, rice: 35, maize: 25 },
    { month: 'Apr', wheat: 61, rice: 42, maize: 28 },
    { month: 'May', wheat: 55, rice: 40, maize: 24 },
    { month: 'Jun', wheat: 67, rice: 45, maize: 30 }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-spin"></div>
            <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <p className="text-xl font-semibold text-gray-700">Loading your analytics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl">
        <div className="px-6 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">FarmChain</h1>
                <Badge className="bg-white/20 text-white border-white/30">
                  🏢 Buyer Dashboard
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 flex items-center space-x-2">
                <Bell className="h-4 w-4" />
                <Badge className="bg-red-500 text-white text-xs px-2 py-1">3</Badge>
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="text-white hover:bg-white/20">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Navigation - Visual */}
        <div className="w-64 bg-white shadow-lg min-h-screen p-6">
          <nav className="space-y-3">
            <Button 
              variant={activeTab === 'dashboard' ? 'default' : 'ghost'} 
              className={`w-full justify-start text-left py-4 ${activeTab === 'dashboard' ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg' : 'hover:bg-gray-100'}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <BarChart3 className="h-5 w-5 mr-3" />
              📊 Dashboard
            </Button>
            
            <Button 
              variant={activeTab === 'orders' ? 'default' : 'ghost'} 
              className={`w-full justify-start text-left py-4 ${activeTab === 'orders' ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg' : 'hover:bg-gray-100'}`}
              onClick={() => setActiveTab('orders')}
            >
              <Package className="h-5 w-5 mr-3" />
              📦 Orders
            </Button>
            
            <Button 
              variant={activeTab === 'intelligence' ? 'default' : 'ghost'} 
              className={`w-full justify-start text-left py-4 ${activeTab === 'intelligence' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' : 'hover:bg-gray-100'}`}
              onClick={() => setActiveTab('intelligence')}
            >
              <TrendingUp className="h-5 w-5 mr-3" />
              🧠 Market Intel
            </Button>
            
            <Button 
              variant={activeTab === 'suppliers' ? 'default' : 'ghost'} 
              className={`w-full justify-start text-left py-4 ${activeTab === 'suppliers' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg' : 'hover:bg-gray-100'}`}
              onClick={() => setActiveTab('suppliers')}
            >
              <Users className="h-5 w-5 mr-3" />
              👨‍🌾 Suppliers
            </Button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-4xl font-bold text-gray-800">📊 Dashboard Overview</h1>
                  <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your orders.</p>
                </div>
                <Button className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white shadow-lg px-8 py-4 text-lg">
                  <Plus className="h-6 w-6 mr-2" />
                  🆕 Create Order
                </Button>
              </div>

              {/* Key Metrics - Enhanced Visual Cards */}
              {metrics && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <MetricCard
                    icon={Package}
                    title="📦 Total Orders"
                    value={metrics.totalOrders}
                    change="+12%"
                    color="bg-gradient-to-br from-blue-500 to-blue-600"
                    bgColor="bg-gradient-to-br from-blue-50 to-blue-100"
                  />
                  <MetricCard
                    icon={Clock}
                    title="⏳ Pending Shipments"
                    value={metrics.pendingShipments}
                    change="-5%"
                    color="bg-gradient-to-br from-yellow-500 to-orange-500"
                    bgColor="bg-gradient-to-br from-yellow-50 to-orange-100"
                  />
                  <MetricCard
                    icon={DollarSign}
                    title="💰 Total Spend"
                    value={metrics.totalSpend}
                    change="+18%"
                    color="bg-gradient-to-br from-green-500 to-green-600"
                    bgColor="bg-gradient-to-br from-green-50 to-green-100"
                  />
                  <MetricCard
                    icon={Users}
                    title="👨‍🌾 Active Suppliers"
                    value={metrics.activeSuppliers}
                    change="+8%"
                    color="bg-gradient-to-br from-purple-500 to-purple-600"
                    bgColor="bg-gradient-to-br from-purple-50 to-purple-100"
                  />
                </div>
              )}

              {/* Recent Orders - Visual Table */}
              <Card className="shadow-xl border-0 bg-white">
                <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 border-b">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                      <Package className="h-6 w-6 mr-3 text-blue-600" />
                      📋 Recent Orders
                    </h3>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View All
                    </Button>
                  </div>
                </div>
                
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700">Order</th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700">Product</th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700">Supplier</th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700">Status</th>
                          <th className="text-left py-4 px-6 font-semibold text-gray-700">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order) => (
                          <tr key={order.id} className="border-b hover:bg-gray-50 transition-colors">
                            <td className="py-4 px-6">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                                  <span className="font-bold text-blue-700">#{order.id}</span>
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-800">{order.quantity}</p>
                                  <p className="text-sm text-gray-600">{order.date}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center space-x-3">
                                <span className="text-2xl">
                                  {order.crop === 'Wheat' ? '🌾' : order.crop === 'Rice' ? '🍚' : '🌽'}
                                </span>
                                <div>
                                  <p className="font-semibold text-gray-800">{order.crop}</p>
                                  <p className="text-sm text-gray-600">Grade A</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                                  <User className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-800">{order.supplier}</p>
                                  <div className="flex items-center">
                                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                    <span className="text-xs text-gray-600 ml-1">4.8</span>
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <Badge className={`${getStatusColor(order.status)} border px-3 py-2 flex items-center space-x-2 w-fit`}>
                                {getStatusIcon(order.status)}
                                <span>{order.status}</span>
                              </Badge>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex space-x-2">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300"
                                  onClick={() => alert(`📋 Viewing details for order #${order.id}`)}
                                >
                                  👁️ View
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  className="hover:bg-green-50 hover:text-green-600 hover:border-green-300"
                                  onClick={() => alert(`📍 Tracking order #${order.id}`)}
                                >
                                  📍 Track
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Price Trends Chart - Enhanced Visual */}
              <Card className="shadow-xl border-0 bg-white">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 border-b">
                  <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                    <LineChart className="h-6 w-6 mr-3 text-purple-600" />
                    📈 Price Trends (Last 6 Months)
                  </h3>
                </div>
                
                <CardContent className="p-6">
                  <div className="h-80 flex items-end justify-around bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6">
                    {mockChartData.map((data, index) => (
                      <div key={index} className="flex flex-col items-center space-y-3">
                        <div className="flex flex-col items-center space-y-2">
                          <div 
                            className="w-12 bg-gradient-to-t from-green-500 to-green-400 rounded-t-lg shadow-lg" 
                            style={{height: `${data.wheat * 2}px`}}
                            title={`Wheat: ${data.wheat}k tons`}
                          />
                          <div 
                            className="w-12 bg-gradient-to-t from-yellow-500 to-yellow-400 rounded-t-lg shadow-lg" 
                            style={{height: `${data.rice * 2}px`}}
                            title={`Rice: ${data.rice}k tons`}
                          />
                          <div 
                            className="w-12 bg-gradient-to-t from-orange-500 to-orange-400 rounded-t-lg shadow-lg" 
                            style={{height: `${data.maize * 2}px`}}
                            title={`Maize: ${data.maize}k tons`}
                          />
                        </div>
                        <span className="text-sm font-semibold text-gray-700">{data.month}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex justify-center mt-6 space-x-8">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-green-400 rounded shadow" />
                      <span className="text-sm font-medium">🌾 Wheat</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-yellow-500 to-yellow-400 rounded shadow" />
                      <span className="text-sm font-medium">🍚 Rice</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-orange-400 rounded shadow" />
                      <span className="text-sm font-medium">🌽 Maize</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'intelligence' && (
            <div className="space-y-8">
              <h1 className="text-4xl font-bold text-gray-800">🧠 Market Intelligence</h1>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Price Forecasts */}
                <Card className="shadow-xl border-0 bg-gradient-to-br from-blue-50 to-purple-50">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6">
                    <h3 className="text-xl font-bold flex items-center">
                      <Target className="h-6 w-6 mr-3" />
                      🎯 Price Forecasts
                    </h3>
                    <p className="opacity-90">AI predictions for next 30 days</p>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 border-2 border-green-200 rounded-xl">
                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl">🌾</span>
                            <span className="font-semibold text-gray-800">Wheat</span>
                          </div>
                          <Badge className="bg-green-100 text-green-800 px-3 py-1">📈 +12%</Badge>
                        </div>
                        <p className="text-sm text-gray-600">Expected to rise due to export demand</p>
                      </div>
                      
                      <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl">
                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl">🍚</span>
                            <span className="font-semibold text-gray-800">Rice</span>
                          </div>
                          <Badge className="bg-yellow-100 text-yellow-800 px-3 py-1">➡️ Stable</Badge>
                        </div>
                        <p className="text-sm text-gray-600">Prices expected to remain stable</p>
                      </div>
                      
                      <div className="p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl">🌽</span>
                            <span className="font-semibold text-gray-800">Maize</span>
                          </div>
                          <Badge className="bg-red-100 text-red-800 px-3 py-1">📉 -5%</Badge>
                        </div>
                        <p className="text-sm text-gray-600">Seasonal decline expected</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Supply Traceability */}
                <Card className="shadow-xl border-0 bg-gradient-to-br from-green-50 to-teal-50">
                  <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-6">
                    <h3 className="text-xl font-bold flex items-center">
                      <MapPin className="h-6 w-6 mr-3" />
                      📍 Supply Traceability
                    </h3>
                    <p className="opacity-90">Track from farm to delivery</p>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="p-4 border-2 border-gray-200 rounded-xl bg-white">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                              <span className="font-bold text-blue-700">#001</span>
                            </div>
                            <div>
                              <p className="font-semibold text-gray-800">Order #001</p>
                              <p className="text-sm text-gray-600">🌾 Wheat from Punjab</p>
                            </div>
                          </div>
                          <MapPin className="h-5 w-5 text-green-600" />
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-gray-700">Harvested by Rajesh Kumar</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-gray-700">Quality certified - Grade A</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Truck className="h-4 w-4 text-blue-600" />
                            <span className="text-sm text-gray-700">In transit to Mumbai</span>
                          </div>
                        </div>
                        
                        <div className="mt-4 flex space-x-2">
                          <Badge className="bg-green-100 text-green-800">✅ Quality Certified</Badge>
                          <Badge className="bg-blue-100 text-blue-800">🚛 In Transit</Badge>
                        </div>
                      </div>
                      
                      <Button 
                        variant="outline" 
                        className="w-full py-3 hover:bg-green-50 hover:text-green-600 hover:border-green-300"
                        onClick={() => alert('🗺️ Interactive supply chain map would open here')}
                      >
                        <MapPin className="h-4 w-4 mr-2" />
                        🗺️ View Full Traceability Map
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Market Analysis Report */}
              <Card className="shadow-xl border-0 bg-white">
                <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 border-b">
                  <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                    <PieChart className="h-6 w-6 mr-3 text-orange-600" />
                    📊 Market Analysis Report
                  </h3>
                  <p className="text-gray-600">Comprehensive insights on agricultural trends</p>
                </div>
                
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="relative w-24 h-24 mx-auto mb-4">
                        <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                          <Award className="h-12 w-12 text-white" />
                        </div>
                      </div>
                      <div className="text-4xl font-bold text-green-600 mb-2">85%</div>
                      <p className="text-gray-600 font-medium">🏆 Quality Score</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="relative w-24 h-24 mx-auto mb-4">
                        <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                          <Clock className="h-12 w-12 text-white" />
                        </div>
                      </div>
                      <div className="text-4xl font-bold text-orange-500 mb-2">4.2</div>
                      <p className="text-gray-600 font-medium">⏱️ Avg. Delivery Time (days)</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="relative w-24 h-24 mx-auto mb-4">
                        <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                          <Users className="h-12 w-12 text-white" />
                        </div>
                      </div>
                      <div className="text-4xl font-bold text-purple-600 mb-2">92%</div>
                      <p className="text-gray-600 font-medium">👨‍🌾 Supplier Reliability</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}