'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Sprout,
  BarChart3,
  Package,
  TrendingUp,
  Users,
  DollarSign,
  ShoppingCart,
  MapPin,
  Calendar,
  FileText,
  Settings,
  LogOut,
  Plus,
  Search,
  Filter
} from 'lucide-react'
import { Input } from '@/components/ui/input'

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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-800'
      case 'In Transit': return 'bg-blue-100 text-blue-800'
      case 'Processing': return 'bg-yellow-100 text-yellow-800'
      case 'Cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('farmchain_token')
    localStorage.removeItem('farmchain_user')
    router.push('/')
  }

  const mockChartData = [
    { month: 'Jan', wheat: 45000, rice: 32000, maize: 18000 },
    { month: 'Feb', wheat: 52000, rice: 38000, maize: 22000 },
    { month: 'Mar', wheat: 48000, rice: 35000, maize: 25000 },
    { month: 'Apr', wheat: 61000, rice: 42000, maize: 28000 },
    { month: 'May', wheat: 55000, rice: 40000, maize: 24000 },
    { month: 'Jun', wheat: 67000, rice: 45000, maize: 30000 }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-fresh-white flex items-center justify-center">
        <div className="text-center">
          <Sprout className="h-12 w-12 text-farmchain-green mx-auto mb-4 animate-pulse" />
          <p className="text-farmchain-green font-medium">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Sprout className="h-8 w-8 text-farmchain-green" />
                <span className="text-2xl font-bold text-farmchain-green">FarmChain</span>
              </div>
              <Badge variant="outline" className="text-soil-brown">Buyer Dashboard</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white border-r min-h-screen p-6">
          <nav className="space-y-2">
            <Button 
              variant={activeTab === 'dashboard' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('dashboard')}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
            <Button 
              variant={activeTab === 'orders' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('orders')}
            >
              <Package className="h-4 w-4 mr-2" />
              Order Management
            </Button>
            <Button 
              variant={activeTab === 'intelligence' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('intelligence')}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Market Intelligence
            </Button>
            <Button 
              variant={activeTab === 'suppliers' ? 'default' : 'ghost'} 
              className="w-full justify-start"
              onClick={() => setActiveTab('suppliers')}
            >
              <Users className="h-4 w-4 mr-2" />
              Suppliers
            </Button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-soil-brown">Dashboard Overview</h1>
                <Button className="bg-farmchain-green hover:bg-farmchain-green/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Order
                </Button>
              </div>

              {/* Key Metrics */}
              {metrics && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Orders</p>
                          <p className="text-3xl font-bold text-soil-brown">{metrics.totalOrders}</p>
                        </div>
                        <Package className="h-8 w-8 text-farmchain-green" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Pending Shipments</p>
                          <p className="text-3xl font-bold text-soil-brown">{metrics.pendingShipments}</p>
                        </div>
                        <ShoppingCart className="h-8 w-8 text-harvest-yellow" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Spend</p>
                          <p className="text-3xl font-bold text-soil-brown">{metrics.totalSpend}</p>
                        </div>
                        <DollarSign className="h-8 w-8 text-green-600" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Active Suppliers</p>
                          <p className="text-3xl font-bold text-soil-brown">{metrics.activeSuppliers}</p>
                        </div>
                        <Users className="h-8 w-8 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="h-5 w-5 mr-2" />
                    Recent Orders
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Order ID</th>
                          <th className="text-left py-3 px-4">Product</th>
                          <th className="text-left py-3 px-4">Quantity</th>
                          <th className="text-left py-3 px-4">Supplier</th>
                          <th className="text-left py-3 px-4">Status</th>
                          <th className="text-left py-3 px-4">Date</th>
                          <th className="text-left py-3 px-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order) => (
                          <tr key={order.id} className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4 font-medium">#{order.id}</td>
                            <td className="py-3 px-4">{order.crop}</td>
                            <td className="py-3 px-4">{order.quantity}</td>
                            <td className="py-3 px-4">{order.supplier}</td>
                            <td className="py-3 px-4">
                              <Badge className={getStatusColor(order.status)}>
                                {order.status}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">{order.date}</td>
                            <td className="py-3 px-4">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => alert(`Viewing order details for #${order.id}`)}
                              >
                                View
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Price Trends Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Price Trends (Last 6 Months)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-around bg-gray-50 rounded-lg p-4">
                    {mockChartData.map((data, index) => (
                      <div key={index} className="flex flex-col items-center space-y-2">
                        <div className="flex flex-col items-center space-y-1">
                          <div 
                            className="w-8 bg-farmchain-green rounded-t" 
                            style={{height: `${data.wheat / 1000}px`}}
                            title={`Wheat: ₹${data.wheat}`}
                          />
                          <div 
                            className="w-8 bg-harvest-yellow rounded-t" 
                            style={{height: `${data.rice / 1000}px`}}
                            title={`Rice: ₹${data.rice}`}
                          />
                          <div 
                            className="w-8 bg-soil-brown rounded-t" 
                            style={{height: `${data.maize / 1000}px`}}
                            title={`Maize: ₹${data.maize}`}
                          />
                        </div>
                        <span className="text-xs text-gray-600">{data.month}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center mt-4 space-x-6">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-farmchain-green rounded mr-2" />
                      <span className="text-sm">Wheat</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-harvest-yellow rounded mr-2" />
                      <span className="text-sm">Rice</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-soil-brown rounded mr-2" />
                      <span className="text-sm">Maize</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-soil-brown">Order Management</h1>
                <Button className="bg-farmchain-green hover:bg-farmchain-green/90">
                  <Plus className="h-4 w-4 mr-2" />
                  New Order
                </Button>
              </div>

              <div className="flex space-x-4">
                <div className="flex-1">
                  <Input 
                    placeholder="Search orders..." 
                    className="w-full"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-left py-4 px-6">Order ID</th>
                          <th className="text-left py-4 px-6">Product</th>
                          <th className="text-left py-4 px-6">Quantity</th>
                          <th className="text-left py-4 px-6">Supplier</th>
                          <th className="text-left py-4 px-6">Status</th>
                          <th className="text-left py-4 px-6">Date</th>
                          <th className="text-left py-4 px-6">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentOrders.map((order) => (
                          <tr key={order.id} className="border-b hover:bg-gray-50">
                            <td className="py-4 px-6 font-medium">#{order.id}</td>
                            <td className="py-4 px-6">{order.crop}</td>
                            <td className="py-4 px-6">{order.quantity}</td>
                            <td className="py-4 px-6">{order.supplier}</td>
                            <td className="py-4 px-6">
                              <Badge className={getStatusColor(order.status)}>
                                {order.status}
                              </Badge>
                            </td>
                            <td className="py-4 px-6">{order.date}</td>
                            <td className="py-4 px-6">
                              <div className="flex space-x-2">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => alert(`Viewing order #${order.id}`)}
                                >
                                  View
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => alert(`Tracking order #${order.id}`)}
                                >
                                  Track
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
            </div>
          )}

          {activeTab === 'intelligence' && (
            <div className="space-y-6">
              <h1 className="text-3xl font-bold text-soil-brown">Market Intelligence</h1>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Price Forecasts</CardTitle>
                    <CardDescription>AI-powered price predictions for next 30 days</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Wheat</span>
                          <Badge className="bg-green-100 text-green-800">↗ +12%</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Expected to rise due to export demand</p>
                      </div>
                      <div className="p-4 bg-yellow-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Rice</span>
                          <Badge className="bg-yellow-100 text-yellow-800">→ Stable</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Prices expected to remain stable</p>
                      </div>
                      <div className="p-4 bg-red-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Maize</span>
                          <Badge className="bg-red-100 text-red-800">↘ -5%</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Seasonal decline expected</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Supply Traceability</CardTitle>
                    <CardDescription>Track your orders from farm to delivery</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">Order #001</span>
                          <MapPin className="h-4 w-4 text-farmchain-green" />
                        </div>
                        <p className="text-sm text-gray-600">Wheat from Rajesh Kumar, Punjab</p>
                        <div className="mt-2 flex space-x-2">
                          <Badge className="bg-green-100 text-green-800">Quality Certified</Badge>
                          <Badge className="bg-blue-100 text-blue-800">In Transit</Badge>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => alert('Feature demo: Interactive map would show supply chain')}
                      >
                        View Full Traceability Map
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Market Analysis Report</CardTitle>
                  <CardDescription>Comprehensive insights on agricultural commodity trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-farmchain-green">85%</div>
                      <p className="text-sm text-gray-600">Quality Score</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-harvest-yellow">4.2</div>
                      <p className="text-sm text-gray-600">Avg. Delivery Time (days)</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-soil-brown">92%</div>
                      <p className="text-sm text-gray-600">Supplier Reliability</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'suppliers' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-soil-brown">Supplier Network</h1>
                <Button className="bg-farmchain-green hover:bg-farmchain-green/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Supplier
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'Rajesh Kumar', location: 'Punjab', crops: 'Wheat, Rice', rating: 4.8, orders: 23 },
                  { name: 'Sunita Devi', location: 'Bihar', crops: 'Rice, Maize', rating: 4.6, orders: 18 },
                  { name: 'Ram Singh', location: 'Haryana', crops: 'Wheat, Mustard', rating: 4.9, orders: 31 }
                ].map((supplier, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-farmchain-green rounded-full flex items-center justify-center">
                          <Users className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-soil-brown">{supplier.name}</h3>
                          <p className="text-sm text-gray-600">{supplier.location}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Crops:</span>
                          <span className="text-sm font-medium">{supplier.crops}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Rating:</span>
                          <Badge className="bg-green-100 text-green-800">★ {supplier.rating}</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Orders:</span>
                          <span className="text-sm font-medium">{supplier.orders}</span>
                        </div>
                      </div>
                      <Button 
                        className="w-full mt-4" 
                        variant="outline"
                        onClick={() => alert(`Viewing ${supplier.name}'s profile`)}
                      >
                        View Profile
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}