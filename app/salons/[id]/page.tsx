import Link from 'next/link'

const salon = {
  id: '1',
  name: 'Lotus Nails & Spa',
  address: '123 Main St',
  city: 'Cincinnati',
  state: 'OH',
  zip: '45202',
  phone: '(513) 555-0001',
  website: 'https://example.com',
  hours: {
    'Monday': '10:00 AM - 7:00 PM',
    'Tuesday': '10:00 AM - 7:00 PM',
    'Wednesday': '10:00 AM - 7:00 PM',
    'Thursday': '10:00 AM - 7:00 PM',
    'Friday': '10:00 AM - 8:00 PM',
    'Saturday': '10:00 AM - 8:00 PM',
    'Sunday': 'Closed',
  },
  services: ['Gel Nails', 'Acrylics', 'Manicures', 'Pedicures', 'Nail Art', 'Extensions'],
  rating: 4.8,
  reviews: 124,
}

export default function SalonPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/search" className="text-primary font-semibold mb-6 inline-block">
        ← Back to Search
      </Link>

      <div className="bg-white rounded-lg shadow-sm mb-8 p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{salon.name}</h1>
        
        <div className="flex items-center gap-6 mb-6">
          <div>
            <div className="text-4xl font-bold text-primary">{salon.rating}</div>
            <div className="text-sm text-gray-500">{salon.reviews} reviews</div>
          </div>
          <div className="text-gray-600">
            <p className="font-semibold mb-2">{salon.address}</p>
            <p>{salon.city}, {salon.state} {salon.zip}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 py-8 border-t border-b border-gray-200">
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Contact</h3>
            <p className="mb-2">
              <a href={`tel:${salon.phone}`} className="text-primary hover:underline">
                {salon.phone}
              </a>
            </p>
            {salon.website && (
              <p>
                <a href={salon.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  Visit Website →
                </a>
              </p>
            )}
          </div>
          
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Services</h3>
            <div className="flex flex-wrap gap-2">
              {salon.services.map((service) => (
                <span key={service} className="badge">
                  {service}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="py-8">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Hours</h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(salon.hours).map(([day, time]) => (
              <div key={day} className="flex justify-between text-sm">
                <span className="font-medium text-gray-700">{day}</span>
                <span className="text-gray-600">{time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4 pt-8 border-t border-gray-200">
          <a href={`tel:${salon.phone}`} className="btn-primary flex-1">
            Call Salon
          </a>
          {salon.website && (
            <a href={salon.website} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1">
              Book Online
            </a>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="border-b border-gray-200 pb-4 last:border-b-0">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-900">Customer {i + 1}</p>
                  <p className="text-sm text-gray-500">⭐ {5 - i} stars</p>
                </div>
              </div>
              <p className="text-gray-600">
                Great salon! Friendly staff, clean environment, and amazing nail work. Will definitely come back.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
