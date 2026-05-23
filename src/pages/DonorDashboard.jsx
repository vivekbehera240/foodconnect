import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyDonations, deleteDonation } from '../api/donations'
import { urgencyColor, statusColor } from '../utils/urgencyColors'

export default function DonorDashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [donations, setDonations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDonations()
  }, [])

  const fetchDonations = async () => {
    try {
      const res = await getMyDonations()
      setDonations(res.data.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this donation?')) return
    try {
      await deleteDonation(id)
      setDonations(donations.filter(d => d.id !== id))
    } catch (err) {
      alert('Failed to delete')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Donations</h1>
            <p className="text-gray-500 text-sm mt-1">Manage your food donations</p>
          </div>
          <button
            onClick={() => navigate('/donor/add')}
            className="px-6 py-2.5 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition">
            + Add Food Donation
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-gray-800">{donations.length}</p>
            <p className="text-gray-500 text-sm">Total</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-green-600">
              {donations.filter(d => d.status === 'AVAILABLE').length}
            </p>
            <p className="text-gray-500 text-sm">Available</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {donations.filter(d => d.status === 'ACCEPTED').length}
            </p>
            <p className="text-gray-500 text-sm">Accepted</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-purple-600">
              {donations.filter(d => d.status === 'DELIVERED').length}
            </p>
            <p className="text-gray-500 text-sm">Delivered</p>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading...</div>
        ) : donations.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🍱</p>
            <p className="text-gray-500 text-lg">No donations yet</p>
            <button
              onClick={() => navigate('/donor/add')}
              className="mt-4 px-6 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition">
              Add Your First Donation
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {donations.map(donation => (
              <div key={donation.id} className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-800 text-lg">{donation.foodName}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full border ${urgencyColor(donation.urgencyLevel)}`}>
                    {donation.urgencyLevel}
                  </span>
                </div>
                <div className="space-y-1 text-sm text-gray-600 mb-4">
                  <p>📦 {donation.quantity} {donation.unit}</p>
                  <p>📍 {donation.address}</p>
                  <p>⏰ {new Date(donation.expiryTime).toLocaleString()}</p>
                  <p>📞 {donation.contact}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor(donation.status)}`}>
                    {donation.status}
                  </span>
                  <button
                    onClick={() => handleDelete(donation.id)}
                    className="text-red-400 hover:text-red-600 text-sm transition">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}