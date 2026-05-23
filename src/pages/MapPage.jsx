import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { getAllDonations } from '../api/donations'
import { urgencyColor } from '../utils/urgencyColors'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const urgencyIcon = (level) => L.divIcon({
  className: '',
  html: `<div style="
    background:${level === 'HIGH' ? '#ef4444' : level === 'MEDIUM' ? '#f97316' : '#22c55e'};
    width:16px;
    height:16px;
    border-radius:50%;
    border:3px solid white;
    box-shadow:0 2px 6px rgba(0,0,0,0.4)">
  </div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
})

export default function MapPage() {
  const navigate = useNavigate()
  const [donations, setDonations] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  useEffect(() => {
    fetchDonations()
  }, [])

  const fetchDonations = async () => {
    try {
      const res = await getAllDonations()
      setDonations(res.data.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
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
          {user ? (
            <button
              onClick={() => navigate(user.role === 'DONOR' ? '/donor' : '/ngo')}
              className="px-4 py-2 border border-green-600 text-green-600 rounded-lg text-sm hover:bg-green-50 transition">
              Dashboard
            </button>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition">
              Login
            </button>
          )}
        </div>
      </nav>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <div className="w-80 bg-white shadow-sm overflow-y-auto">
          <div className="p-4 border-b">
            <h2 className="font-bold text-gray-800">Available Donations</h2>
            <p className="text-xs text-gray-500 mt-1">{donations.length} donations found</p>
            <div className="flex gap-3 mt-3 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span> High
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-orange-500 inline-block"></span> Medium
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span> Low
              </span>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-10 text-gray-400">Loading...</div>
          ) : donations.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-3xl mb-2">🍱</p>
              <p className="text-gray-500 text-sm">No donations yet</p>
            </div>
          ) : (
            <div>
              {donations.map(donation => (
                <div
                  key={donation.id}
                  onClick={() => setSelected(donation)}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${
                    selected?.id === donation.id ? 'bg-green-50 border-l-4 border-l-green-500' : ''
                  }`}>
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-medium text-gray-800 text-sm">{donation.foodName}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${urgencyColor(donation.urgencyLevel)}`}>
                      {donation.urgencyLevel}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">📦 {donation.quantity} {donation.unit}</p>
                  <p className="text-xs text-gray-500">📍 {donation.address}</p>
                  <p className="text-xs text-gray-500">
                    ⏰ {new Date(donation.expiryTime).toLocaleString()}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      openMaps(donation.latitude, donation.longitude)
                    }}
                    className="mt-2 text-xs text-blue-500 hover:text-blue-700">
                    Navigate to this location
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Map */}
        <div className="flex-1">
          <MapContainer
            center={[19.0760, 72.8777]}
            zoom={11}
            style={{ height: '100%', width: '100%' }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="OpenStreetMap contributors"
            />
            {donations.map(donation => (
              <Marker
                key={donation.id}
                position={[donation.latitude, donation.longitude]}
                icon={urgencyIcon(donation.urgencyLevel)}>
                <Popup>
                  <div style={{ minWidth: '160px' }}>
                    <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                      {donation.foodName}
                    </p>
                    <p style={{ fontSize: '12px', color: '#666' }}>
                      📦 {donation.quantity} {donation.unit}
                    </p>
                    <p style={{ fontSize: '12px', color: '#666' }}>
                      📍 {donation.address}
                    </p>
                    <p style={{ fontSize: '12px', color: '#666' }}>
                      📞 {donation.contact}
                    </p>
                    <button
                      onClick={() => openMaps(donation.latitude, donation.longitude)}
                      style={{
                        marginTop: '8px',
                        background: '#16a34a',
                        color: 'white',
                        border: 'none',
                        padding: '4px 12px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        width: '100%'
                      }}>
                      Navigate
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  )
}