'use client'

import { useState } from 'react'
import Link from 'next/link'

const dummySalons = [
  {
    id: '1',
    name: 'Lotus Nails & Spa',
    city: 'Cincinnati',
    phone: '(513) 555-0001',
    services: ['Gel', 'Acrylics', 'Manicures'],
    rating: 4.8,
    reviews: 124,
    premium_status: 'premium',
  },
  {
    id: '2',
    name: 'Crystal Nails',
    city: 'Cincinnati',
    phone: '(513) 555-0002',
    services: ['Gel', 'Dip Powder', 'Pedicures'],
    rating: 4.6,
    reviews: 89,
    premium_status: 'free',
  },
  {
    id: '3',
    name: 'Dayton Nails Studio',
    city: 'Dayton',
    phone: '(937) 555-0003',
    services: ['Acrylics', 'Extensions'],
    rating: 4.7,
    reviews: 156,
    premium_status: 'premium',
  },
]

export default function SearchPage() {
  const [city, setCity] = useState('')
  const [service, setService] = useState('')
  const [results, setResults] = useState(dummySalons)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    
    let filtered = dummySalons
    if (city) {
      filtered = filtered.filter(s => s.city.toLowerCase().includes(city.toLowerCase()))
    }
    if (service) {
      filtered = filtered.filter(s => s.services.some(svc => svc.toLowerCase().includes(service.toLowerCase())))
    }
    
    setResults(filtered)
  }

  return (
    <div>
      <div className="bg-gray-50 py-12">
        <div className="section-container">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Search Nail Salons</h1>
          <p className="text-gray-600 text-lg mb-8">Find the perfect salon in Southwest Ohio</p>
          
          <form onSubmit={handleSearch} className="bg-white p-6 rounded-lg shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Cities</option>
                  <option value="Cincinnati">Cincinnati</option>
                  <option value="Dayton">Dayton</option>
                  <option value="Springfield">Springfield</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Services</option>
                  <option value="Gel">Gel Nails</option>
                  <option value="Acrylics">Acrylics</option>
                  <option value="Dip Powder">Dip Powder</option>
                  <option value="Extensions">Extensions</option>
                  <option value="Manicures">Manicures</option>
                  <option value="Pedicures">Pedicures</option>
                </select>
              </div>
              
              <div className="flex items-end">
                <button type="submit" className="btn-primary w-full">
                  Search
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Results */}
      <div className="section-container">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{results.length} Salons Found</h2>
        
        {results.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No salons found matching your criteria</p>
            <button onClick={() => { setCity(''); setService(''); setResults(dummySalons); }} className="btn-primary">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {results.map((salon) => (
              <Link key={salon.id} href={`/salons/${salon.id}`}>
                <div className="card cursor-pointer">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{salon.name}</h3>
                        {salon.premium_status === 'premium' && (
                          <span className="badge">Premium</span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-2">{salon.city}</p>
                      <p className="text-sm text-gray-500 mb-3">{salon.phone}</p>
                      <div className="flex gap-2 flex-wrap">
                        {salon.services.map((svc) => (
                          <span key={svc} className="bg-pink-100 text-primary text-xs px-2 py-1 rounded">
                            {svc}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{salon.rating}</div>
                      <p className="text-sm text-gray-500">{salon.reviews} reviews</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
