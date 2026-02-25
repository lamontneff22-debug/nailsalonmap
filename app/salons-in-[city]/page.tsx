import Link from 'next/link'
import { Metadata } from 'next'

const cityData: Record<string, { name: string; description: string; count: number }> = {
  'cincinnati': {
    name: 'Cincinnati',
    description: 'Find the best nail salons in Cincinnati, Ohio. From gel nails to acrylics, discover top-rated salons in your area.',
    count: 15,
  },
  'dayton': {
    name: 'Dayton',
    description: 'Discover the finest nail salons in Dayton, Ohio. Book your favorite nail salon with real customer reviews.',
    count: 12,
  },
  'springfield': {
    name: 'Springfield',
    description: 'Explore nail salons in Springfield, Ohio. Find gel nails, acrylics, and more from trusted local salons.',
    count: 8,
  },
}

const dummySalons = [
  {
    id: '1',
    name: 'Lotus Nails & Spa',
    address: '123 Main St',
    city: 'Cincinnati',
    services: ['Gel', 'Acrylics', 'Manicures'],
    rating: 4.8,
    reviews: 124,
    premium_status: 'premium',
  },
  {
    id: '2',
    name: 'Crystal Nails',
    address: '456 Oak Ave',
    city: 'Cincinnati',
    services: ['Gel', 'Dip Powder', 'Pedicures'],
    rating: 4.6,
    reviews: 89,
    premium_status: 'free',
  },
]

export async function generateStaticParams() {
  return Object.keys(cityData).map((city) => ({
    city,
  }))
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const city = cityData[params.city.toLowerCase()]
  return {
    title: `Best Nail Salons in ${city?.name || 'Ohio'} | NailSalonMap`,
    description: city?.description,
    keywords: `nail salons ${city?.name}, best nails ${city?.name}, gel nails ${city?.name}`,
  }
}

export default function CityPage({ params }: { params: { city: string } }) {
  const city = cityData[params.city.toLowerCase()]
  
  if (!city) {
    return (
      <div className="section-container text-center py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">City Not Found</h1>
        <p className="text-gray-600 mb-6">Sorry, we don't have listings for this city yet.</p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 py-12">
        <div className="section-container">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Nail Salons in {city.name}
          </h1>
          <p className="text-lg text-gray-600 mb-4">{city.description}</p>
          <p className="text-gray-600">{city.count} salons found</p>
        </div>
      </div>

      <div className="section-container">
        <div className="space-y-4 my-12">
          {dummySalons.map((salon) => (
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
                    <p className="text-gray-600 mb-2">{salon.address}</p>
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

        {/* SEO Content Section */}
        <div className="py-12 bg-gray-50 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About {city.name} Nail Salons</h2>
          <p className="text-gray-600 mb-4">
            {city.name} has a thriving community of professional nail salons offering everything from traditional manicures and pedicures to specialized treatments like gel nails, acrylics, and dip powder nail applications.
          </p>
          <p className="text-gray-600">
            Whether you're looking for a quick touch-up or a complete nail transformation, you'll find experienced professionals ready to help. Our directory makes it easy to compare salons, read customer reviews, and find the perfect fit for your needs.
          </p>
        </div>

        {/* Related Services */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Services in {city.name}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {['Gel Nails', 'Acrylics', 'Dip Powder', 'Extensions', 'Manicures', 'Pedicures'].map((service) => (
              <Link key={service} href={`/${service.toLowerCase().replace(/\s+/g, '-')}-in-${params.city.toLowerCase()}`}>
                <div className="card text-center">
                  <p className="font-semibold text-gray-900">{service}</p>
                  <span className="text-primary text-sm">Browse →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
