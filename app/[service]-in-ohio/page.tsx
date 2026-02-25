import Link from 'next/link'
import { Metadata } from 'next'

const serviceData: Record<string, { name: string; description: string; content: string }> = {
  'gel-nails-in-ohio': {
    name: 'Gel Nails in Ohio',
    description: 'Find the best gel nail services in Southwest Ohio. Professional gel nail applications with lasting shine and durability.',
    content: 'Gel nails have become one of the most popular nail services. Our directory helps you find experienced nail technicians offering gel applications in Cincinnati, Dayton, and Springfield.',
  },
  'acrylics-in-ohio': {
    name: 'Acrylic Nails in Ohio',
    description: 'Discover top-rated acrylic nail salons in Southwest Ohio. Strong, durable, and beautiful nail enhancements.',
    content: 'Acrylic nails remain a classic choice for long-lasting, customizable nail enhancements. Find skilled technicians near you.',
  },
  'dip-powder-in-ohio': {
    name: 'Dip Powder Nails in Ohio',
    description: 'Get beautiful dip powder nails at salons across Southwest Ohio. A modern alternative to gel nails.',
    content: 'Dip powder nails offer a unique alternative with a textured finish and impressive durability. Explore our directory.',
  },
}

const dummySalons = [
  {
    id: '1',
    name: 'Lotus Nails & Spa',
    city: 'Cincinnati',
    rating: 4.8,
    reviews: 124,
  },
  {
    id: '3',
    name: 'Dayton Nails Studio',
    city: 'Dayton',
    rating: 4.7,
    reviews: 156,
  },
]

export async function generateStaticParams() {
  return Object.keys(serviceData).map((service) => ({
    service,
  }))
}

export function generateMetadata({ params }: { params: { service: string } }): Metadata {
  const service = serviceData[params.service.toLowerCase()]
  return {
    title: `${service?.name} | NailSalonMap`,
    description: service?.description,
    keywords: `${params.service.replace(/-/g, ' ')}, nail salons ohio`,
  }
}

export default function ServicePage({ params }: { params: { service: string } }) {
  const service = serviceData[params.service.toLowerCase()]
  
  if (!service) {
    return (
      <div className="section-container text-center py-20">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Service Not Found</h1>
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{service.name}</h1>
          <p className="text-lg text-gray-600">{service.description}</p>
        </div>
      </div>

      <div className="section-container py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Salons Offering {service.name}</h2>
        <div className="space-y-4 mb-12">
          {dummySalons.map((salon) => (
            <Link key={salon.id} href={`/salons/${salon.id}`}>
              <div className="card cursor-pointer">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{salon.name}</h3>
                    <p className="text-gray-600">{salon.city}</p>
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

        {/* Content Section */}
        <div className="bg-gray-50 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About {service.name}</h2>
          <p className="text-gray-600 mb-4">{service.content}</p>
          <p className="text-gray-600">
            Use NailSalonMap to find salons that specialize in this service, compare customer reviews, and book your appointment today.
          </p>
        </div>

        {/* Related Cities */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Find {service.name} by City</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Cincinnati', 'Dayton', 'Springfield'].map((city) => (
              <Link key={city} href={`/salons-in-${city.toLowerCase()}`}>
                <div className="card text-center">
                  <h3 className="font-semibold text-gray-900">{city}</h3>
                  <span className="text-primary text-sm">View Salons →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
