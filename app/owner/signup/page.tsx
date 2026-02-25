import Link from 'next/link'

export default function OwnerSignup() {
  return (
    <div>
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 py-12">
        <div className="section-container">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Claim Your Salon</h1>
          <p className="text-lg text-gray-600">Get your salon in front of thousands of potential customers in minutes.</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">1</div>
            <h3 className="font-bold text-gray-900 mb-2">Sign Up</h3>
            <p className="text-sm text-gray-600">Create your account in 2 minutes</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">2</div>
            <h3 className="font-bold text-gray-900 mb-2">Add Your Salon</h3>
            <p className="text-sm text-gray-600">Fill in your salon details & hours</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">3</div>
            <h3 className="font-bold text-gray-900 mb-2">Go Live</h3>
            <p className="text-sm text-gray-600">Start getting customer bookings</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Salon Name</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your Salon Name" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="your@email.com" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="••••••••" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="(555) 123-4567" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Cincinnati</option>
                <option>Dayton</option>
                <option>Springfield</option>
              </select>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                ✅ <strong>Free listing included!</strong> We'll activate your salon immediately upon signup. Upgrade to Premium anytime for featured placement and extra features.
              </p>
            </div>

            <button type="submit" className="btn-primary w-full">
              Create Free Account
            </button>

            <p className="text-center text-sm text-gray-600">
              Already have an account? <Link href="/owner/login" className="text-primary font-semibold hover:underline">Sign In</Link>
            </p>
          </form>
        </div>

        <div className="bg-gray-50 rounded-lg p-8">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Premium Features</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-gray-600">Featured placement on city pages</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-gray-600">Up to 20 salon photos</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-gray-600">Review management & responses</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-gray-600">Booking button integration</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-primary font-bold">✓</span>
              <span className="text-gray-600">Advanced analytics dashboard</span>
            </div>
          </div>
          <p className="text-center mt-6 text-gray-600">
            <strong>Just $49/month</strong> — Cancel anytime
          </p>
        </div>
      </div>
    </div>
  )
}
