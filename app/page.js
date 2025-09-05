'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Sprout, 
  ArrowRight,
  Users, 
  Building,
  Mic,
  BarChart3,
  ShieldCheck,
  CreditCard,
  Bot,
  Award,
  TrendingUp,
  Star,
  Play,
  Phone,
  Mail
} from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const [showDemo, setShowDemo] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const heroImages = [
    'https://images.unsplash.com/photo-1605000797499-95a51c5269ae',
    'https://images.unsplash.com/photo-1602867741746-6df80f40b3f6',
    'https://images.pexels.com/photos/2049001/pexels-photo-2049001.jpeg'
  ]

  const cropImages = [
    'https://images.unsplash.com/photo-1590779033100-9f60a05a013d',
    'https://images.unsplash.com/photo-1519996529931-28324d5a630e',
    'https://images.unsplash.com/photo-1529313780224-1a12b68bed16'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const VisualFeature = ({ icon: Icon, title, image, description, color = "bg-farmchain-green" }) => (
    <div className="visual-card group cursor-pointer">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className={`absolute top-4 right-4 p-3 ${color} rounded-full shadow-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-soil-brown mb-2 flex items-center">
          <Icon className={`h-5 w-5 mr-2 ${color.replace('bg-', 'text-')}`} />
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  )

  const IconStat = ({ icon: Icon, value, label, color = "text-farmchain-green" }) => (
    <div className="text-center group">
      <div className="icon-button mx-auto mb-4 group-hover:pulse-glow">
        <Icon className={`h-8 w-8 text-white`} />
      </div>
      <div className={`text-3xl font-bold ${color} mb-2`}>{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  )

  const steps = [
    {
      icon: Phone,
      title: "📱 Sign Up",
      description: "Easy registration with mobile number",
      image: "https://images.pexels.com/photos/2049001/pexels-photo-2049001.jpeg"
    },
    {
      icon: Sprout,
      title: "🌾 List Crops",
      description: "Show your harvest with photos",
      image: "https://images.unsplash.com/photo-1529313780224-1a12b68bed16"
    },
    {
      icon: Bot,
      title: "🤖 AI Price",
      description: "Get best market rates instantly",
      image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d"
    },
    {
      icon: CreditCard,
      title: "💰 Get Paid",
      description: "Secure payment in your account",
      image: "https://images.unsplash.com/photo-1519996529931-28324d5a630e"
    }
  ]

  return (
    <div className="min-h-screen bg-fresh-white overflow-hidden">
      {/* Floating Crop Icons */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="crop-float absolute top-20 left-10 text-6xl">🌾</div>
        <div className="crop-float absolute top-40 right-20 text-5xl">🥕</div>
        <div className="crop-float absolute bottom-40 left-20 text-4xl">🍅</div>
        <div className="crop-float absolute bottom-20 right-10 text-5xl">🥔</div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2 group cursor-pointer">
              <div className="p-2 bg-farmchain-green rounded-lg group-hover:pulse-glow">
                <Sprout className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-farmchain-green">FarmChain</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => router.push('/farmer/login')}
                className="flex items-center space-x-2"
              >
                <Users className="h-4 w-4" />
                <span className="hidden sm:block">Login</span>
              </Button>
              <Button 
                className="bg-farmchain-green hover:bg-farmchain-green/90 flex items-center space-x-2"
                onClick={() => setShowDemo(true)}
              >
                <Play className="h-4 w-4" />
                <span>Demo</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Visual Carousel */}
      <section className="relative min-h-screen flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
          style={{
            backgroundImage: `linear-gradient(rgba(55, 90, 10, 0.7), rgba(55, 90, 10, 0.7)), url('${heroImages[currentImageIndex]}')`
          }}
        />
        
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Badge className="mb-6 bg-harvest-yellow text-soil-brown text-lg px-6 py-2 animate-bounce">
              ✨ 10,000+ हैप्पी farmers 
            </Badge>
            
            <h1 className="text-4xl md:text-7xl font-bold mb-8 slide-up">
              🌾 किसान से 
              <span className="block text-harvest-yellow">सीधे खरीदार तक</span>
            </h1>
            
            <p className="text-xl md:text-3xl mb-12 opacity-90 slide-up">
              बिना बिचौलिया • सही दाम • तुरंत पेमेंट
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center slide-up">
              <Button 
                size="lg"
                className="bg-harvest-yellow text-soil-brown hover:bg-harvest-yellow/90 text-xl px-12 py-6 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
                onClick={() => router.push('/farmer/signup')}
              >
                <Users className="mr-3 h-8 w-8" />
                👨‍🌾 किसान बनें
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-farmchain-green text-xl px-12 py-6 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
                onClick={() => router.push('/buyer/signup')}
              >
                <Building className="mr-3 h-8 w-8" />
                🏢 खरीदार बनें
              </Button>
            </div>
          </div>
        </div>

        {/* Visual Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex ? 'bg-harvest-yellow w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section - Visual Icons */}
      <section className="py-16 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <IconStat 
              icon={Users} 
              value="10K+" 
              label="खुश किसान" 
              color="text-farmchain-green"
            />
            <IconStat 
              icon={Building} 
              value="500+" 
              label="खरीदार कंपनी" 
              color="text-harvest-yellow"
            />
            <IconStat 
              icon={TrendingUp} 
              value="30%" 
              label="ज्यादा कमाई" 
              color="text-green-600"
            />
            <IconStat 
              icon={Award} 
              value="100%" 
              label="सुरक्षित पेमेंट" 
              color="text-blue-600"
            />
          </div>
        </div>
      </section>

      {/* How It Works - Visual Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-soil-brown mb-6">
              🚀 कैसे काम करता है?
            </h2>
            <p className="text-xl text-gray-600">सिर्फ 4 आसान steps में</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="visual-card text-center p-6">
                  <div className="relative h-32 w-32 mx-auto mb-6 rounded-full overflow-hidden">
                    <img 
                      src={step.image} 
                      alt={step.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-farmchain-green/20 flex items-center justify-center">
                      <div className="text-4xl">{step.title.split(' ')[0]}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-soil-brown mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-8 w-8 text-farmchain-green" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features - Visual Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-soil-brown mb-6">
              🌟 खास फीचर्स
            </h2>
            <p className="text-xl text-gray-600">आपकी सफलता के लिए</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <VisualFeature
              icon={Mic}
              title="🎤 Voice Control"
              image="https://images.pexels.com/photos/2049001/pexels-photo-2049001.jpeg"
              description="बोलकर ऑर्डर करें, पढ़ना-लिखना जरूरी नहीं"
              color="bg-purple-600"
            />
            <VisualFeature
              icon={Bot}
              title="🤖 AI Helper"
              image="https://images.unsplash.com/photo-1590779033100-9f60a05a013d"
              description="बेस्ट प्राइस और बारगेनिंग में मदद"
              color="bg-blue-600"
            />
            <VisualFeature
              icon={ShieldCheck}
              title="🛡️ सुरक्षित रिकॉर्ड"
              image="https://images.unsplash.com/photo-1529313780224-1a12b68bed16"
              description="आपका डेटा 100% सुरक्षित और प्राइवेट"
              color="bg-green-600"
            />
            <VisualFeature
              icon={CreditCard}
              title="💳 तुरंत पेमेंट"
              image="https://images.unsplash.com/photo-1519996529931-28324d5a630e"
              description="फसल बेचते ही पैसा आपके खाते में"
              color="bg-harvest-yellow"
            />
            <VisualFeature
              icon={BarChart3}
              title="📊 मार्केट रेट"
              image="https://images.pexels.com/photos/2255935/pexels-photo-2255935.jpeg"
              description="लाइव मंडी भाव और प्राइस ट्रेंड"
              color="bg-red-600"
            />
            <VisualFeature
              icon={Award}
              title="🏆 Quality Check"
              image="https://images.pexels.com/photos/974314/pexels-photo-974314.jpeg"
              description="डिजिटल सर्टिफिकेट और क्वालिटी गारंटी"
              color="bg-orange-600"
            />
          </div>
        </div>
      </section>

      {/* Success Stories - Visual Testimonials */}
      <section className="py-20 bg-farmchain-green text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              ⭐ किसान की सफलता
            </h2>
            <p className="text-xl opacity-90">सच्ची कहानियां, सच्चे नतीजे</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "राजेश कुमार जी",
                location: "पंजाब",
                image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae",
                story: "गेहूं में 30% ज्यादा दाम मिला! अब बिचौलिया की जरूरत नहीं।",
                rating: 5,
                profit: "₹45,000 extra"
              },
              {
                name: "सुनीता देवी",
                location: "बिहार", 
                image: "https://images.unsplash.com/photo-1602867741746-6df80f40b3f6",
                story: "AI ने सही रेट बताया। अब मैं confident हूं।",
                rating: 5,
                profit: "₹28,000 extra"
              },
              {
                name: "रामेश यादव",
                location: "उत्तर प्रदेश",
                image: "https://images.pexels.com/photos/2049001/pexels-photo-2049001.jpeg", 
                story: "Voice से order करता हूं। बहुत आसान है!",
                rating: 5,
                profit: "₹35,000 extra"
              }
            ].map((farmer, index) => (
              <Card key={index} className="bg-white/10 border-white/20 text-white overflow-hidden hover:scale-105 transition-transform duration-300">
                <div className="relative h-48">
                  <img 
                    src={farmer.image} 
                    alt={farmer.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="flex mb-2">
                      {[...Array(farmer.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-harvest-yellow fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <Badge className="bg-harvest-yellow text-soil-brown text-lg px-4 py-1">
                      {farmer.profit}
                    </Badge>
                  </div>
                  <p className="text-lg mb-4 italic">"{farmer.story}"</p>
                  <div className="text-center">
                    <p className="font-semibold text-xl">{farmer.name}</p>
                    <p className="opacity-75">{farmer.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Action Focused */}
      <section className="py-20 bg-harvest-yellow relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="crop-float absolute top-10 left-20 text-6xl opacity-20">🌽</div>
          <div className="crop-float absolute bottom-10 right-20 text-8xl opacity-20">🍅</div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-soil-brown">
            🚀 आज ही शुरू करें!
          </h2>
          <p className="text-2xl mb-12 text-soil-brown/80">
            हजारों किसान कमा रहे हैं extra income
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg"
              className="bg-farmchain-green hover:bg-farmchain-green/90 text-white text-2xl px-16 py-8 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
              onClick={() => router.push('/farmer/signup')}
            >
              <Users className="mr-4 h-10 w-10" />
              👨‍🌾 अभी रजिस्टर करें
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-4 border-soil-brown text-soil-brown hover:bg-soil-brown hover:text-white text-2xl px-16 py-8 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
              onClick={() => setShowDemo(true)}
            >
              <Play className="mr-4 h-10 w-10" />
              📱 Demo देखें
            </Button>
          </div>
        </div>
      </section>

      {/* Footer - Minimal & Visual */}
      <footer className="bg-soil-brown text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-6 md:mb-0">
              <div className="p-3 bg-farmchain-green rounded-lg">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold">FarmChain</div>
                <div className="text-sm opacity-75">किसान की खुशी</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5" />
                <span>1800-FARMCHAIN</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>help@farmchain.in</span>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2025 FarmChain. सभी अधिकार सुरक्षित। 🌾</p>
          </div>
        </div>
      </footer>

      {/* Demo Modal */}
      {showDemo && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="p-4 bg-farmchain-green rounded-full w-20 h-20 mx-auto mb-4">
                  <Play className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-soil-brown">🎯 Demo चुनें</h3>
                <p className="text-gray-600">कौन सा experience देखना है?</p>
              </div>
              
              <div className="space-y-4">
                <Button 
                  className="w-full text-left p-6 h-auto bg-purple-50 hover:bg-purple-100 border border-purple-200" 
                  variant="outline"
                  onClick={() => {
                    setShowDemo(false)
                    router.push('/farmer/dashboard')
                  }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-purple-600 rounded-lg">
                      <Mic className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">👨‍🌾 Farmer Dashboard</div>
                      <div className="text-sm text-gray-600">Voice control + Mobile friendly</div>
                    </div>
                  </div>
                </Button>
                
                <Button 
                  className="w-full text-left p-6 h-auto bg-blue-50 hover:bg-blue-100 border border-blue-200" 
                  variant="outline"
                  onClick={() => {
                    setShowDemo(false)
                    router.push('/buyer/dashboard')
                  }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-600 rounded-lg">
                      <BarChart3 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">🏢 Buyer Dashboard</div>
                      <div className="text-sm text-gray-600">Analytics + Management tools</div>
                    </div>
                  </div>
                </Button>
                
                <Button 
                  variant="ghost" 
                  className="w-full"
                  onClick={() => setShowDemo(false)}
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