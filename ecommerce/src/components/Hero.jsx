import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='[w3.org](http://www.w3.org/2000/svg)'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Discover Your
              <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-yellow-400">
                Perfect Style
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-indigo-100 max-w-lg mx-auto md:mx-0">
              Explore our curated collection of premium products. Quality meets affordability 
              with exclusive deals you won't find anywhere else.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-indigo-600 font-semibold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Shop Now
                <svg
                  className="ml-2 w-5 h-5"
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
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-indigo-600 transition-all duration-300"
              >
                View Collection
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 flex justify-center md:justify-start gap-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-white">10K+</p>
                <p className="text-indigo-200 text-sm">Happy Customers</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">500+</p>
                <p className="text-indigo-200 text-sm">Products</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white">24/7</p>
                <p className="text-indigo-200 text-sm">Support</p>
              </div>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="hidden md:block relative">
            <div className="relative z-10">
              <div className="w-80 h-80 mx-auto bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                <div className="w-64 h-64 bg-white/20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-32 h-32 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                </div>
              </div>
            </div>
            {/* Floating elements */}
            <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400 rounded-lg opacity-80 animate-bounce" style={{ animationDuration: '3s' }} />
            <div className="absolute bottom-10 right-10 w-16 h-16 bg-pink-400 rounded-full opacity-80 animate-bounce" style={{ animationDuration: '2.5s' }} />
            <div className="absolute top-1/2 right-0 w-12 h-12 bg-blue-400 rounded-lg opacity-80 animate-bounce" style={{ animationDuration: '3.5s' }} />
          </div>
        </div>
      </div>

      {/* Wave SVG */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="[w3.org](http://www.w3.org/2000/svg)"
          className="w-full"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-gray-50 dark:fill-gray-900"
          />
        </svg>
      </div>
    </section>
  )
}

export default Hero
