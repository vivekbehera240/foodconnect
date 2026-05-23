import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllDonations } from '../api/donations'
import { acceptDonation, getMyPickups, updatePickupStatus } from '../api/pickup'
import { urgencyColor, statusColor } from '../utils/urgencyColors'

export default function NGODashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [donations, setDonations] = useState([])
  const [pickups, setPickups] = useState([])
  const [activeTab, setActiveTab] = useState('available')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [donRes, pickRes] = await Promise.all([
        getAllDonations(),
        getMyPickups()
      ])
      setDonations(donRes.data.data)
      setPickups(pickRes.data.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleAccept = async (donationId) => {
    try {
      await acceptDonation(donationId)
      alert('Donation accepted! Check My Pickups tab.')
      fetchData()
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to accept')
    }
  }

  const handleStatusUpdate = async (pickupId, status) => {
    try {
      await updatePickupStatus(pickupId, status)
      fetchData()
    } catch (err) {
      alert('Failed to update status')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

  const openMaps = (lat, lng) => {
    window.open(
      'https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng,
      '_blank'
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🥗</span>
          <span className="text-xl font-bold text-green-700">FoodConnect AI</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Hi, {user.name}</span>
          <button
            onClick={() => navigate('/map')}
            className="px-4 py-2 border border-green-600 text-green-600 rounded-lg text-sm hover:bg-green-50 transition">
            View Map
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm hover:bg-red-100 transition">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">NGO Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">
            Find and accept food donations near you
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-green-600">{donations.length}</p>
            <p className="text-gray-500 text-sm">Available Donations</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-blue-600">{pickups.length}</p>
            <p className="text-gray-500 text-sm">My Pickups</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-purple-600">
              {pickups.filter(p => p.status === 'DELIVERED').length}
            </p>
            <p className="text-gray-500 text-sm">Delivered</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('available')}
            className={`px-6 py-2.5 rounded-xl text-sm font-medium transition ${
              activeTab === 'available'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}>
            Available Donations
          </button>
          <button
            onClick={() => setActiveTab('pickups')}
            className={`px-6 py-2.5 rounded-xl text-sm font-medium transition ${
              activeTab === 'pickups'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}>
            My Pickups ({pickups.length})
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading...</div>
        ) : activeTab === 'available' ? (
          <div>
            {donations.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-5xl mb-4">🍱</p>
                <p className="text-gray-500">No donations available right now</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {donations.map(donation => (
                  <div key={donation.id}
                    className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-gray-800 text-lg">
                        {donation.foodName}
                      </h3>
                      <span className={`text-xs px-2 py-1 rounded-full border ${urgencyColor(donation.urgencyLevel)}`}>
                        {donation.urgencyLevel}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600 mb-4">
                      <p>📦 {donation.quantity} {donation.unit}</p>
                      <p>📍 {donation.address}</p>
                      <p>⏰ {new Date(donation.expiryTime).toLocaleString()}</p>
                      <p>📞 {donation.contact}</p>
                      <p>👤 {donation.donor?.name}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor(donation.status)}`}>
                        {donation.status}
                      </span>
                      <div className="flex gap-2 items-center">
                        <button
                          onClick={() => openMaps(donation.latitude, donation.longitude)}
                          className="text-blue-500 hover:text-blue-700 text-sm">
                          Navigate
                        </button>
                        <button
                          onClick={() => handleAccept(donation.id)}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition">
                          Accept
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            {pickups.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-5xl mb-4">🤝</p>
                <p className="text-gray-500">No pickups accepted yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pickups.map(pickup => (
                  <div key={pickup.id}
                    className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
                    <h3 className="font-semibold text-gray-800 text-lg mb-3">
                      {pickup.donation?.foodName}
                    </h3>
                    <div className="space-y-1 text-sm text-gray-600 mb-4">
                      <p>📦 {pickup.donation?.quantity} {pickup.donation?.unit}</p>
                      <p>📍 {pickup.donation?.address}</p>
                      <p>📞 {pickup.donation?.contact}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor(pickup.status)}`}>
                        {pickup.status}
                      </span>
                      <div className="flex gap-2">
                        {pickup.status === 'ACCEPTED' && (
                          <button
                            onClick={() => handleStatusUpdate(pickup.id, 'PICKED_UP')}
                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition">
                            Mark Picked Up
                          </button>
                        )}
                        {pickup.status === 'PICKED_UP' && (
                          <button
                            onClick={() => handleStatusUpdate(pickup.id, 'DELIVERED')}
                            className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition">
                            Mark Delivered
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}