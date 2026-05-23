import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createDonation } from '../api/donations'

export default function DonorAddFood() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    foodName: '',
    quantity: '',
    unit: 'kg',
    expiryTime: '',
    imageUrl: '',
    latitude: '',
    longitude: '',
    address: '',
    contact: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm({
          ...form,
          latitude: pos.coords.latitude.toFixed(6),
          longitude: pos.coords.longitude.toFixed(6)
        })
        alert('Location captured!')
      },
      () => alert('Could not get location')
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await createDonation({
        ...form,
        quantity: parseInt(form.quantity),
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
      })
      navigate('/donor')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create donation')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🥗</span>
          <span className="text-xl font-bold text-green-700">FoodConnect AI</span>
        </div>
        <button
          onClick={() => navigate('/donor')}
          className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg text-sm hover:bg-gray-50 transition">
          Back to Dashboard
        </button>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Add Food Donation</h1>
        <p className="text-gray-500 text-sm mb-8">Fill in the details of the food you want to donate</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Food Name</label>
            <input
              name="foodName"
              required
              value={form.foodName}
              onChange={handleChange}
              placeholder="e.g. Cooked Rice, Bread, Biryani"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input
                name="quantity"
                type="number"
                required
                min="1"
                value={form.quantity}
                onChange={handleChange}
                placeholder="e.g. 50"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
              <select
                name="unit"
                value={form.unit}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="kg">kg</option>
                <option value="plates">plates</option>
                <option value="boxes">boxes</option>
                <option value="litres">litres</option>
                <option value="packets">packets</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Time</label>
            <input
              name="expiryTime"
              type="datetime-local"
              required
              value={form.expiryTime}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
            <input
              name="contact"
              required
              value={form.contact}
              onChange={handleChange}
              placeholder="Your phone number"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              name="address"
              required
              value={form.address}
              onChange={handleChange}
              placeholder="Pickup address"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location Coordinates</label>
            <button
              type="button"
              onClick={getLocation}
              className="w-full border-2 border-dashed border-green-300 text-green-600 rounded-lg px-4 py-3 text-sm hover:bg-green-50 transition mb-3">
              📍 Auto-detect My Location
            </button>
            <div className="grid grid-cols-2 gap-4">
              <input
                name="latitude"
                required
                value={form.latitude}
                onChange={handleChange}
                placeholder="Latitude"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                name="longitude"
                required
                value={form.longitude}
                onChange={handleChange}
                placeholder="Longitude"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL (optional)</label>
            <input
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/food.jpg"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-xl font-medium hover:bg-green-700 transition disabled:opacity-50 text-base">
            {loading ? 'Submitting...' : 'Submit Donation'}
          </button>
        </form>
      </div>
    </div>
  )
}