'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sprout, Phone, MapPin, User, ArrowLeft } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function FarmerSignup() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    location: '',
    landSize: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await fetch('/api/auth/farmer/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      
      if (data.success) {
        setSuccess(true)
        setTimeout(() => router.push('/farmer/login'), 3000)
      }
    } catch (error) {
      console.error('Signup error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (success) {
    return (
      <div className="min-h-screen bg-fresh-white flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Sprout className="h-8 w-8 text-farmchain-green" />
            </div>
            <CardTitle className="text-farmchain-green">Registration Successful!</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <Alert className="mb-6">
              <AlertDescription>
                Thank you for joining FarmChain! A field officer will contact you within 24 hours to complete your registration and provide training.
              </AlertDescription>
            </Alert>
            <p className="text-gray-600 mb-4">
              You will be redirected to login page shortly...
            </p>
            <Button onClick={() => router.push('/farmer/login')} className="w-full">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-fresh-white">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.push('/')}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center space-x-2">
            <Sprout className="h-6 w-6 text-farmchain-green" />
            <span className="text-xl font-bold text-farmchain-green">FarmChain</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 flex items-center justify-center">
        <div className="w-full max-w-md">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <User className="h-8 w-8 text-farmchain-green" />
              </div>
              <CardTitle className="text-2xl text-farmchain-green">Join as a Farmer</CardTitle>
              <CardDescription>
                Start selling directly to buyers and get fair prices for your crops
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-6">
                <AlertDescription>
                  <strong>Simple Process:</strong> A field officer will help you complete registration and provide free training on using FarmChain.
                </AlertDescription>
              </Alert>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="mobile">Mobile Number *</Label>
                  <div className="flex">
                    <div className="flex items-center px-3 bg-gray-50 border border-r-0 rounded-l-md">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span className="ml-2 text-sm">+91</span>
                    </div>
                    <Input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="9876543210"
                      className="rounded-l-none"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="location">Location (Village, District, State) *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      id="location"
                      name="location"
                      type="text"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g., Bhogpur, Jalandhar, Punjab"
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="landSize">Land Size (in acres)</Label>
                  <Input
                    id="landSize"
                    name="landSize"
                    type="number"
                    value={formData.landSize}
                    onChange={handleChange}
                    placeholder="e.g., 5"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-farmchain-green hover:bg-farmchain-green/90"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Register Now'}
                </Button>
              </form>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Already have an account?{' '}
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-farmchain-green"
                    onClick={() => router.push('/farmer/login')}
                  >
                    Login here
                  </Button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}