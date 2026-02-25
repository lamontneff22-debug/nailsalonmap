import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NailSalonMap - The Nail Salon Directory That Actually Gets You In',
  description: 'Find and book the best nail salons in Southwest Ohio. Search by city, service, and ratings.',
  keywords: 'nail salon, gel nails, acrylics, dip powder, Cincinnati, Dayton, Springfield',
  openGraph: {
    title: 'NailSalonMap - The Nail Salon Directory That Actually Gets You In',
    description: 'Find and book the best nail salons in Southwest Ohio.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white">
        <header className="border-b">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold text-primary">
              💅 NailSalonMap
            </a>
            <div className="flex gap-6">
              <a href="/search" className="text-gray-600 hover:text-primary">Search</a>
              <a href="/blog" className="text-gray-600 hover:text-primary">Blog</a>
              <a href="/owner/login" className="text-gray-600 hover:text-primary">For Salons</a>
            </div>
          </nav>
        </header>
        
        <main className="min-h-screen">
          {children}
        </main>
        
        <footer className="bg-gray-900 text-white mt-20">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold mb-4">Popular Cities</h3>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="/salons-in-cincinnati" className="hover:text-white">Cincinnati</a></li>
                  <li><a href="/salons-in-dayton" className="hover:text-white">Dayton</a></li>
                  <li><a href="/salons-in-springfield" className="hover:text-white">Springfield</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Services</h3>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="/gel-nails-in-ohio" className="hover:text-white">Gel Nails</a></li>
                  <li><a href="/acrylics-in-ohio" className="hover:text-white">Acrylics</a></li>
                  <li><a href="/dip-powder-in-ohio" className="hover:text-white">Dip Powder</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">For Owners</h3>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="/owner/signup" className="hover:text-white">Claim Listing</a></li>
                  <li><a href="/owner/pricing" className="hover:text-white">Premium</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Company</h3>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="/blog" className="hover:text-white">Blog</a></li>
                  <li><a href="/admin" className="hover:text-white">Admin</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
              <p>&copy; 2025 NailSalonMap. The Nail Salon Directory That Actually Gets You In.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
