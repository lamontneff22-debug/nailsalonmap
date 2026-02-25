import Link from 'next/link'

export default function OwnerLogin() {
  return (
    <div>
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 py-12">
        <div className="section-container">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Salon Owner Login</h1>
          <p className="text-lg text-gray-600">Manage your salon listing and premium account.</p>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="your@email.com" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="••••••••" />
            </div>

            <button type="submit" className="btn-primary w-full">
              Sign In
            </button>

            <p className="text-center text-sm text-gray-600">
              Don't have an account? <Link href="/owner/signup" className="text-primary font-semibold hover:underline">Sign Up</Link>
            </p>
          </form>
        </div>

        <div className="text-center">
          <Link href="/owner/forgot-password" className="text-sm text-primary hover:underline">
            Forgot your password?
          </Link>
        </div>
      </div>
    </div>
  )
}
