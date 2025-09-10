import { Card, CardContent } from '@/components/ui/card'
import { TrendingUp } from 'lucide-react'

/**
 * MetricCard component for displaying key metrics with icons and trends
 * @param {Object} props
 * @param {React.Component} props.icon - Lucide React icon component
 * @param {string} props.title - Title of the metric
 * @param {string|number} props.value - Value to display
 * @param {string} [props.change] - Change percentage (e.g., "+12%")
 * @param {string} [props.color] - Background color class for the icon
 * @param {string} [props.bgColor] - Background color class for the card
 */
export function MetricCard({ icon: Icon, title, value, change, color = "bg-gradient-to-br from-blue-500 to-blue-600", bgColor = "bg-gradient-to-br from-blue-50 to-blue-100" }) {
  return (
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
}