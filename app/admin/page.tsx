'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const adminData = {
    totalSalons: 37,
    premiumSalons: 12,
    totalRevenue: 5880,
    monthlyRevenue: 1470,
    pendingApprovals: 3,
    stats: {
      views: 45230,
      clicks: 12450,
      conversions: 348,
    },
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="section-container py-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage salons, revenue, and platform analytics</p>
        </div>
      </div>

      <div className="section-container py-8">
        {/* Tabs */}
        <div className="flex gap-4 border-b border-gray-200 mb-8 overflow-x-auto">
          {['Overview', 'Salons', 'Revenue', 'Approvals', 'Analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`px-4 py-2 font-semibold border-b-2 transition whitespace-nowrap ${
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
                <p className="text-gray-600 text-sm mb-2">Total Salons</p>
                <p className="text-3xl font-bold text-gray-900">{adminData.totalSalons}</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Premium Salons</p>
                <p className="text-3xl font-bold text-primary">{adminData.premiumSalons}</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Monthly Revenue</p>
                <p className="text-3xl font-bold text-green-600">${adminData.monthlyRevenue}</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Pending Approvals</p>
                <p className="text-3xl font-bold text-orange-600">{adminData.pendingApprovals}</p>
                {adminData.pendingApprovals > 0 && (
                  <p className="text-xs text-orange-600 mt-2">⚠️ Action needed</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Total Views</p>
                <p className="text-2xl font-bold">{adminData.stats.views.toLocaleString()}</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Total Clicks</p>
                <p className="text-2xl font-bold">{adminData.stats.clicks.toLocaleString()}</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Conversions</p>
                <p className="text-2xl font-bold">{adminData.stats.conversions}</p>
              </div>
            </div>
          </div>
        )}

        {/* Salons Tab */}
        {activeTab === 'salons' && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">All Salons ({adminData.totalSalons})</h2>
              <input type="search" placeholder="Search salons..." className="px-4 py-2 border border-gray-300 rounded-lg" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Salon Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">City</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Premium</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[...Array(5)].map((_, i) => (
                    <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">Salon {i + 1}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">Cincinnati</td>
                      <td className="px-6 py-4 text-sm"><span className="badge">Active</span></td>
                      <td className="px-6 py-4 text-sm text-gray-600">{i % 2 === 0 ? 'Yes' : 'No'}</td>
                      <td className="px-6 py-4 text-sm">
                        <button className="text-primary hover:underline">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Revenue Tab */}
        {activeTab === 'revenue' && (
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Revenue Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-700">Total Lifetime Revenue</span>
                <span className="text-2xl font-bold text-green-600">${adminData.totalRevenue}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-700">Current Month</span>
                <span className="text-2xl font-bold text-green-600">${adminData.monthlyRevenue}</span>
              </div>
              <div className="flex justify-between items-center pb-4">
                <span className="text-gray-700">Active Premium Salons</span>
                <span className="text-xl font-bold">{adminData.premiumSalons}</span>
              </div>
            </div>
          </div>
        )}

        {/* Approvals Tab */}
        {activeTab === 'approvals' && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Pending Approvals</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="p-6 hover:bg-gray-50">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900">New Salon {i + 1}</h3>
                      <p className="text-sm text-gray-600">Cincinnati, OH</p>
                    </div>
                    <span className="text-sm text-gray-500">2 hours ago</span>
                  </div>
                  <div className="flex gap-3">
                    <button className="btn-primary text-sm py-2 px-4">Approve</button>
                    <button className="btn-secondary text-sm py-2 px-4">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-lg p-8 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Analytics</h2>
            <p className="text-gray-600 mb-6">Detailed analytics and insights coming soon.</p>
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500">Analytics dashboard in development</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
