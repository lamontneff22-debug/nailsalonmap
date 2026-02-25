import Link from 'next/link'

const cities = ['Cincinnati', 'Dayton', 'Springfield']
const services = ['Gel Nails', 'Acrylics', 'Dip Powder', 'Extensions', 'Manicures', 'Pedicures']

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-50 to-purple-50 py-20">
        <div className="section-container text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            The Nail Salon Directory That Actually Gets You In
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Find the best nail salons in Southwest Ohio. Search by city, service, and real customer reviews.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/search" className="btn-primary">
              Search Salons
            </Link>
            <Link href="/owner/signup" className="btn-outline">
              Add Your Salon
            </Link>
          </div>
        </div>
      </section>

      {/* Search by City */}
      <section className="section-container">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Browse by City</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cities.map((city) => (
            <Link key={city} href={`/salons-in-${city.toLowerCase()}`}>
              <div className="card cursor-pointer">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{city}</h3>
                <p className="text-gray-600">Explore all nail salons in {city}</p>
                <span className="text-primary font-semibold mt-4 inline-block">View Salons →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Search by Service */}
      <section className="bg-gray-50 py-20">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Browse by Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {services.map((service) => (
              <Link key={service} href={`/${service.toLowerCase().replace(/\s+/g, '-')}-in-ohio`}>
                <div className="card text-center">
                  <h3 className="font-semibold text-gray-900">{service}</h3>
                  <span className="text-primary text-sm">Browse →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="section-container">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Salons</h2>
        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <p className="text-gray-600 mb-4">Featured salons coming soon! Upgrade to premium to get featured here.</p>
          <Link href="/owner/pricing" className="btn-primary">
            Learn About Premium
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-20">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold mb-4">Own a Nail Salon?</h2>
          <p className="text-lg mb-8 opacity-90">
            Get your salon in front of thousands of potential customers. It takes 2 minutes.
          </p>
          <Link href="/owner/signup" className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block">
            Claim Your Listing
          </Link>
        </div>
      </section>
    </div>
  )
}
