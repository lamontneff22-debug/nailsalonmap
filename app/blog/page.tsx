import Link from 'next/link'

const blogPosts = [
  {
    id: '1',
    title: 'Best Nail Salons in Southwest Ohio',
    slug: 'best-nail-salons-southwest-ohio',
    excerpt: 'Our guide to finding the top-rated nail salons across Cincinnati, Dayton, and Springfield.',
    date: 'Feb 24, 2025',
    readTime: '5 min read',
  },
  {
    id: '2',
    title: 'Gel vs Acrylic Nails: Which is Right for You?',
    slug: 'gel-vs-acrylic-nails',
    excerpt: 'Understand the differences between gel and acrylic nails to make the best choice for your lifestyle.',
    date: 'Feb 20, 2025',
    readTime: '4 min read',
  },
  {
    id: '3',
    title: 'Dip Powder Nails: Everything You Need to Know',
    slug: 'dip-powder-nails-guide',
    excerpt: 'A comprehensive guide to dip powder nails, including benefits, application process, and maintenance tips.',
    date: 'Feb 15, 2025',
    readTime: '6 min read',
  },
]

export default function BlogPage() {
  return (
    <div>
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 py-12">
        <div className="section-container">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">NailSalonMap Blog</h1>
          <p className="text-lg text-gray-600">Tips, guides, and insights about nail care and finding the perfect salon.</p>
        </div>
      </div>

      <div className="section-container">
        <div className="space-y-8 py-12">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <div className="card cursor-pointer border-l-4 border-l-primary">
                <h2 className="text-2xl font-bold text-gray-900 mb-2 hover:text-primary transition">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <div className="flex gap-4">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <span className="text-primary font-semibold">Read More →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="bg-primary text-white rounded-lg p-12 text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="mb-6 opacity-90">Get tips, salon insights, and nail trends delivered to your inbox.</p>
          <form className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
              required
            />
            <button type="submit" className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
