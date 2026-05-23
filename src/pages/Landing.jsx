import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 shadow-sm bg-white">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🥗</span>
          <span className="text-xl font-bold text-green-700">FoodConnect AI</span>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/login')}
            className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition">
            Login
          </button>
          <button
            onClick={() => navigate('/register')}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex flex-col items-center justify-center text-center px-4 py-24 bg-gradient-to-b from-green-50 to-white">
        <span className="bg-green-100 text-green-700 text-sm px-4 py-1 rounded-full mb-6">
          Reducing food waste across India
        </span>
        <h1 className="text-5xl font-bold text-gray-900 mb-6 max-w-3xl leading-tight">
          Connect Surplus Food with
          <span className="text-green-600"> People Who Need It</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mb-10">
          FoodConnect AI helps restaurants, weddings, and households donate
          excess food to NGOs and needy people — reducing waste and hunger together.
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/register')}
            className="px-8 py-3 bg-green-600 text-white rounded-xl text-lg hover:bg-green-700 transition shadow-md">
            Donate Food
          </button>
          <button
            onClick={() => navigate('/map')}
            className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl text-lg hover:bg-gray-50 transition">
            View Map
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto py-16 px-4">
        <div className="text-center">
          <p className="text-4xl font-bold text-green-600">500+</p>
          <p className="text-gray-500 mt-1">Donations Made</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold text-green-600">120+</p>
          <p className="text-gray-500 mt-1">NGOs Connected</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold text-green-600">2000+</p>
          <p className="text-gray-500 mt-1">Meals Delivered</p>
        </div>
      </div>

      {/* How it works */}
      <div className="bg-gray-50 py-16 px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
            <div className="text-4xl mb-4">🍱</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Donor Posts Food
            </h3>
            <p className="text-gray-500 text-sm">
              Restaurants, households or events post surplus food with
              quantity, location and expiry time.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              NGO Finds Nearby Food
            </h3>
            <p className="text-gray-500 text-sm">
              NGOs see available donations on a live map and accept
              the nearest ones instantly.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Food Gets Delivered
            </h3>
            <p className="text-gray-500 text-sm">
              Volunteers pick up and deliver food to those who need
              it most — tracked end to end.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-400 text-sm">
        Built with purpose — FoodConnect AI © 2026
      </footer>
    </div>
  )
}