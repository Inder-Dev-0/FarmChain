'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Sprout, 
  Shield, 
  CreditCard, 
  Bot, 
  Award, 
  Users, 
  TrendingUp, 
  Handshake,
  Mic,
  BarChart3,
  MapPin
} from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const [showDemo, setShowDemo] = useState(false)

  const features = [
    {
      icon: <Sprout className="h-8 w-8 text-farmchain-green" />,
      title: "Digital Mandi",
      description: "Connect directly with buyers and eliminate middlemen for better prices.",
      image: "https://images.unsplash.com/photo-1647268772035-85a4cf15d37a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYWdyaWN1bHR1cmV8ZW58MHx8fHwxNzU3MDkyMjcwfDA&ixlib=rb-4.1.0&q=85"
    },
    {
      icon: <Shield className="h-8 w-8 text-farmchain-green" />,
      title: "Tamper-Proof Records",
      description: "All transactions are secure and transparent with digital certificates.",
      image: "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxmYXJtaW5nJTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3NTcwOTIyNzd8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      icon: <CreditCard className="h-8 w-8 text-farmchain-green" />,
      title: "Escrow Payments",
      description: "Safe and secure payments held until delivery confirmation.",
      image: "https://images.pexels.com/photos/5230961/pexels-photo-5230961.jpeg"
    },
    {
      icon: <Bot className="h-8 w-8 text-farmchain-green" />,
      title: "AI Bargaining Assistant",
      description: "Get fair prices with AI-powered market analysis and negotiation help.",
      image: "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxmYXJtaW5nJTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3NTcwOTIyNzd8MA&ixlib=rb-4.1.0&q=85"
    }
  ]

  const partners = [
    "Bihar FPO", "Maharashtra Farmers Union", "Punjab Agricultural Co-op", 
    "Karnataka Organic Farmers", "Tamil Nadu Rice Producers"
  ]

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Punjab",
      text: "FarmChain helped me get 30% better prices for my wheat. No more middlemen!",
      rating: 5
    },
    {
      name: "Sunita Devi",
      location: "Bihar",
      text: "The AI assistant showed me the exact market rates. I feel more confident now.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-fresh-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Sprout className="h-8 w-8 text-farmchain-green" />
            <span className="text-2xl font-bold text-farmchain-green">FarmChain</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#features" className="text-soil-brown hover:text-farmchain-green transition-colors">Features</a>
            <a href="#partners" className="text-soil-brown hover:text-farmchain-green transition-colors">Partners</a>
            <a href="#testimonials" className="text-soil-brown hover:text-farmchain-green transition-colors">Stories</a>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => router.push('/farmer/login')}>
              Login
            </Button>
            <Button 
              className="bg-farmchain-green hover:bg-farmchain-green/90"
              onClick={() => setShowDemo(true)}
            >
              Try Demo
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(55, 90, 10, 0.7), rgba(55, 90, 10, 0.7)), url('https://images.unsplash.com/photo-1696371269645-7297d31dd4d6')`
          }}
        />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Badge className="mb-6 bg-harvest-yellow text-soil-brown">
              Trusted by 10,000+ Farmers
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Connecting Farmers & Buyers for a{' '}
              <span className="text-harvest-yellow">Fairer Future</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              A transparent, trust-first platform that empowers farmers with fair prices 
              and eliminates middlemen from agricultural trade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-harvest-yellow text-soil-brown hover:bg-harvest-yellow/90 text-lg px-8 py-3"
                onClick={() => router.push('/farmer/signup')}
              >
                <Users className="mr-2 h-5 w-5" />
                For Farmers
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-farmchain-green text-lg px-8 py-3"
                onClick={() => router.push('/buyer/signup')}
              >
                <Handshake className="mr-2 h-5 w-5" />
                For Buyers
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-soil-brown">
              The Journey from Problem to Solution
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Problem */}
              <Card className="text-center border-red-200">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                    <TrendingUp className="h-8 w-8 text-red-600 rotate-180" />
                  </div>
                  <CardTitle className="text-red-600">The Problem</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Fragmented supply chains, unfair middlemen, and lack of price transparency 
                    keep farmers from getting fair value for their hard work.
                  </p>
                </CardContent>
              </Card>

              {/* Solution */}
              <Card className="text-center border-farmchain-green/20">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Handshake className="h-8 w-8 text-farmchain-green" />
                  </div>
                  <CardTitle className="text-farmchain-green">The Solution</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    FarmChain creates direct connections between farmers and buyers, 
                    eliminating middlemen and ensuring transparent, fair pricing.
                  </p>
                </CardContent>
              </Card>

              {/* Technology */}
              <Card className="text-center border-harvest-yellow/20">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                    <Shield className="h-8 w-8 text-harvest-yellow" />
                  </div>
                  <CardTitle className="text-harvest-yellow">The Technology</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Trust-first platform with AI-powered price discovery, digital certificates, 
                    and secure escrow payments for complete transparency.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-soil-brown">
                Core Features
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need for transparent and fair agricultural trade
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-cover bg-center" style={{backgroundImage: `url(${feature.image})`}} />
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      {feature.icon}
                      <CardTitle className="text-soil-brown">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-soil-brown">
              Trusted Partners
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              Working with leading Farmer Producer Organizations across India
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {partners.map((partner, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg text-center">
                  <p className="font-medium text-soil-brown">{partner}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-farmchain-green text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Farmer Success Stories
            </h2>
            <p className="text-xl opacity-90 mb-12">
              Real farmers, real results, real impact
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-white/10 border-white/20 text-white">
                  <CardContent className="pt-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-harvest-yellow">★</span>
                      ))}
                    </div>
                    <p className="text-lg mb-4">"{testimonial.text}"</p>
                    <div className="text-right">
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="opacity-75">{testimonial.location}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-harvest-yellow">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-soil-brown">
              Ready to Transform Your Agricultural Business?
            </h2>
            <p className="text-xl mb-8 text-soil-brown/80">
              Join thousands of farmers and buyers already using FarmChain for fair, transparent trade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-farmchain-green hover:bg-farmchain-green/90 text-white"
                onClick={() => router.push('/farmer/signup')}
              >
                Join as a Farmer
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-soil-brown text-soil-brown hover:bg-soil-brown hover:text-white"
                onClick={() => router.push('/buyer/signup')}
              >
                Request a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-soil-brown text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sprout className="h-6 w-6" />
                <span className="text-xl font-bold">FarmChain</span>
              </div>
              <p className="text-white/80">
                Empowering farmers through transparent, fair agricultural trade.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-white">For Farmers</a></li>
                <li><a href="#" className="hover:text-white">For Buyers</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Training</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">About Us</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2025 FarmChain. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Demo Modal */}
      {showDemo && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Choose Demo Type</CardTitle>
              <CardDescription>
                Experience FarmChain from different perspectives
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                className="w-full" 
                onClick={() => {
                  setShowDemo(false)
                  router.push('/farmer/dashboard')
                }}
              >
                <Mic className="mr-2 h-4 w-4" />
                Farmer Dashboard (Mobile)
              </Button>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  setShowDemo(false)
                  router.push('/buyer/dashboard')
                }}
              >
                <BarChart3 className="mr-2 h-4 w-4" />
                Buyer Dashboard (Web)
              </Button>
              <Button 
                variant="ghost" 
                className="w-full"
                onClick={() => setShowDemo(false)}
              >
                Cancel
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}