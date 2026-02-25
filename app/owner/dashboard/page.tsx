'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function OwnerDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const salonData = {
    name: 'Lotus Nails & Spa',
    city: 'Cincinnati',
    premium: true,
    premiumExpires: '2025-05-24',
    stats: {
      views: 1243,
      clicks: 328,
      calls: 45,
      bookings: 12,
    },
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="section-container py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{salonData.name}</h1>
            <p className="text-gray-600">{salonData.city}, OH</p>
          </div>
          <div className="text-right">
            {salonData.premium && (
              <div className="badge mb-2">Premium Active</div>
            )}
            <p className="text-sm text-gray-600">
              {salonData.premium && `Expires: ${salonData.premiumExpires}`}
            </p>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        {/* Tabs */}
        <div className="flex gap-4 border-b border-gray-200 mb-8">
          {['Overview', 'Listing', 'Photos', 'Reviews', 'Settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`px-4 py-2 font-semibold border-b-2 transition ${
                activeTab === tab.toLowerCase()
                  ? 'text-primary border-primary'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Views</p>
                <p className="text-3xl font-bold text-gray-900">{salonData.stats.views}</p>
                <p className="text-xs text-gray-500 mt-2">This month</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Clicks</p>
                <p className="text-3xl font-bold text-primary">{salonData.stats.clicks}</p>
                <p className="text-xs text-gray-500 mt-2">To your website</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Calls</p>
                <p className="text-3xl font-bold text-primary">{salonData.stats.calls}</p>
                <p className="text-xs text-gray-500 mt-2">Phone clicks</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Bookings</p>
                <p className="text-3xl font-bold text-primary">{salonData.stats.bookings}</p>
                <p className="text-xs text-gray-500 mt-2">This month</p>
              </div>
            </div>

            {!salonData.premium && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-2">Upgrade to Premium</h3>
                <p className="text-gray-600 mb-4">Get featured placement, extra features, and boost your visibility.</p>
                <Link href="/owner/pricing" className="btn-primary">
                  Upgrade Now
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Listing Tab */}
        {activeTab === 'listing' && (
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Listing</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Salon Name</label>
                <input type="text" defaultValue={salonData.name} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                  <input type="url" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                  <input type="text" defaultValue={salonData.city} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Services</label>
                <div className="space-y-2">
                  {['Gel Nails', 'Acrylics', 'Manicures', 'Pedicures', 'Dip Powder', 'Extensions'].map((service) => (
                    <label key={service} className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-gray-700">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn-primary">
                Save Changes
              </button>
            </form>
          </div>
        )}

        {/* Other Tabs Placeholder */}
        {['photos', 'reviews', 'settings'].includes(activeTab) && (
          <div className="bg-white rounded-lg p-8 border border-gray-200 text-center py-12">
            <p className="text-gray-600">Coming soon</p>
          </div>
        )}
      </div>
    </div>
  )
}
