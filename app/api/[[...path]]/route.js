import { NextResponse } from 'next/server'

// Mock data
const mockUsers = {
  farmers: [
    { id: '1', name: 'Rajesh Kumar', location: 'Punjab', mobile: '9876543210', crops: ['wheat', 'rice'] },
    { id: '2', name: 'Sunita Devi', location: 'Bihar', mobile: '9876543211', crops: ['rice', 'maize'] }
  ],
  buyers: [
    { id: '1', name: 'AgriCorp Ltd', email: 'contact@agricorp.com', type: 'rice, wheat' },
    { id: '2', name: 'FoodTech Inc', email: 'procurement@foodtech.com', type: 'organic vegetables' }
  ]
}

const mockOrders = [
  { id: '1', farmerId: '1', crop: 'Wheat', quantity: '500kg', status: 'Pending Grading', price: '₹25,000' },
  { id: '2', farmerId: '1', crop: 'Rice', quantity: '300kg', status: 'Awaiting Payment', price: '₹18,000' },
  { id: '3', farmerId: '2', crop: 'Maize', quantity: '200kg', status: 'Completed', price: '₹12,000' }
]

const mockPrices = {
  wheat: { current: 2050, trend: 'up', change: '+5%' },
  rice: { current: 3200, trend: 'down', change: '-2%' },
  maize: { current: 1800, trend: 'up', change: '+8%' }
}

// Helper function to handle CORS
function handleCORS(request) {
  const origin = request.headers.get('origin')
  const headers = {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  }
  return headers
}

export async function GET(request, { params }) {
  const headers = handleCORS(request)
  const path = params.path?.join('/') || ''

  try {
    if (path === 'health') {
      return NextResponse.json({ status: 'ok' }, { headers })
    }

    if (path === 'farmer/profile/1') {
      return NextResponse.json({
        name: 'Rajesh Kumar',
        location: 'Punjab',
        balance: '₹45,000',
        avatar: '/api/placeholder/64/64'
      }, { headers })
    }

    if (path === 'farmer/orders/1') {
      return NextResponse.json(mockOrders.filter(order => order.farmerId === '1'), { headers })
    }

    if (path === 'market/prices') {
      return NextResponse.json(mockPrices, { headers })
    }

    if (path === 'farmer/next-action/1') {
      return NextResponse.json({
        action: 'Your rice harvest is ready for grading',
        description: 'Schedule a quality inspection for your 300kg rice batch to get the best market price.',
        buttonText: 'Schedule Grading'
      }, { headers })
    }

    if (path === 'ai/bargain') {
      return NextResponse.json({
        farmchainPrice: 3200,
        localMandiPrice: 2800,
        recommendation: 'FarmChain offers ₹400 more per quintal than local mandi. Accept this offer for 14% better returns.',
        confidence: 95
      }, { headers })
    }

    if (path === 'buyer/metrics') {
      return NextResponse.json({
        totalOrders: 156,
        pendingShipments: 23,
        totalSpend: '₹2,45,000',
        activeSuppliers: 45
      }, { headers })
    }

    if (path === 'buyer/recent-orders') {
      return NextResponse.json([
        { id: '1', crop: 'Wheat', quantity: '1000kg', status: 'Delivered', supplier: 'Rajesh Kumar', date: '2024-01-15' },
        { id: '2', crop: 'Rice', quantity: '500kg', status: 'In Transit', supplier: 'Sunita Devi', date: '2024-01-14' },
        { id: '3', crop: 'Maize', quantity: '750kg', status: 'Processing', supplier: 'Ram Singh', date: '2024-01-13' }
      ], { headers })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404, headers })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500, headers })
  }
}

export async function POST(request, { params }) {
  const headers = handleCORS(request)
  const path = params.path?.join('/') || ''

  try {
    const body = await request.json()

    if (path === 'auth/farmer/signup') {
      return NextResponse.json({
        success: true,
        message: 'Registration request received. A field officer will contact you within 24 hours.',
        userId: '1'
      }, { headers })
    }

    if (path === 'auth/buyer/signup') {
      return NextResponse.json({
        success: true,
        message: 'Account created successfully. Welcome to FarmChain!',
        userId: '1'
      }, { headers })
    }

    if (path === 'auth/farmer/login') {
      return NextResponse.json({
        success: true,
        user: { id: '1', name: 'Rajesh Kumar', type: 'farmer' },
        token: 'mock-token-farmer'
      }, { headers })
    }

    if (path === 'auth/buyer/login') {
      return NextResponse.json({
        success: true,
        user: { id: '1', name: 'AgriCorp Ltd', type: 'buyer' },
        token: 'mock-token-buyer'
      }, { headers })
    }

    if (path === 'voice/command') {
      const { command } = body
      let response = "I didn't understand that command. Try saying 'check my balance' or 'show my orders'."
      
      if (command.toLowerCase().includes('balance')) {
        response = "Your current balance is 45,000 rupees."
      } else if (command.toLowerCase().includes('order')) {
        response = "You have 2 active orders. One wheat order pending grading and one rice order awaiting payment."
      } else if (command.toLowerCase().includes('price')) {
        response = "Current wheat price is 2,050 rupees per quintal, up 5% from yesterday."
      }

      return NextResponse.json({ response }, { headers })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404, headers })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500, headers })
  }
}

export async function OPTIONS(request) {
  const headers = handleCORS(request)
  return new NextResponse(null, { status: 200, headers })
}