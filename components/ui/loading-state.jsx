import { Sprout, BarChart3, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * LoadingState component for displaying a consistent loading animation
 * @param {Object} props
 * @param {string} [props.message] - Custom loading message
 * @param {string} [props.icon] - Icon to display (sprout, chart, or custom)
 */
export function LoadingState({ message = "Loading your analytics...", icon = "sprout" }) {
  const getIcon = () => {
    switch (icon) {
      case 'chart':
        return <BarChart3 className="h-8 w-8 text-blue-600" />
      case 'sprout':
      default:
        return <Sprout className="h-8 w-8 text-green-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-spin"></div>
          <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
            {getIcon()}
          </div>
        </div>
        <p className="text-xl font-semibold text-gray-700">{message}</p>
      </div>
    </div>
  )
}

/**
 * ErrorState component for displaying error messages with retry functionality
 * @param {Object} props
 * @param {string} props.error - Error message to display
 * @param {Function} props.onRetry - Function to call when retry button is clicked
 * @param {string} [props.title] - Custom error title
 */
export function ErrorState({ error, onRetry, title = "Error" }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="bg-red-100 p-6 rounded-lg max-w-md mx-auto">
          <AlertCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-red-800 mb-2">{title}</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={onRetry} className="bg-red-600 hover:bg-red-700">
            Try Again
          </Button>
        </div>
      </div>
    </div>
  )
}