export const urgencyColor = (level) => {
  switch (level) {
    case 'HIGH':   return 'bg-red-100 text-red-700 border-red-300'
    case 'MEDIUM': return 'bg-yellow-100 text-yellow-700 border-yellow-300'
    case 'LOW':    return 'bg-green-100 text-green-700 border-green-300'
    default:       return 'bg-gray-100 text-gray-700'
  }
}

export const statusColor = (status) => {
  switch (status) {
    case 'AVAILABLE': return 'bg-green-100 text-green-700'
    case 'ACCEPTED':  return 'bg-blue-100 text-blue-700'
    case 'PICKED_UP': return 'bg-purple-100 text-purple-700'
    case 'DELIVERED': return 'bg-gray-100 text-gray-700'
    default:          return 'bg-gray-100 text-gray-700'
  }
}
