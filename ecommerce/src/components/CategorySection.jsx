import { Link } from 'react-router-dom'

const categories = [
  {
    name: "Men's Clothing",
    slug: "men's clothing",
    icon: '👔',
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: "Women's Clothing",
    slug: "women's clothing",
    icon: '👗',
    color: 'from-pink-500 to-pink-600',
  },
  {
    name: 'Jewelery',
    slug: 'jewelery',
    icon: '💎',
    color: 'from-purple-500 to-purple-600',
  },
  {
    name: 'Electronics',
    slug: 'electronics',
    icon: '📱',
    color: 'from-green-500 to-green-600',
  },
]

function CategorySection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Popular Categories
        </h2>
        <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Browse our most popular categories and find exactly what you're looking for
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {categories.map((category) => (
          <Link
            key={category.slug}
            to={`/products?category=${encodeURIComponent(category.slug)}`}
            className="group relative overflow-hidden rounded-2xl p-6 md:p-8 card-hover"
          >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
            
            {/* Content */}
            <div className="relative z-10 text-center text-white">
              <span className="text-4xl md:text-5xl block mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {category.icon}
              </span>
              <h3 className="text-sm md:text-base font-semibold">
                {category.name}
              </h3>
            </div>

            {/* Hover arrow */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default CategorySection
