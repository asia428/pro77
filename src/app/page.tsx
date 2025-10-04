export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50 text-gray-900 font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 bg-white/80 backdrop-blur-md shadow-md sticky top-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-purple-600">WanderLust</h1>
        <nav className="hidden md:flex space-x-6 font-medium">
          <a href="#" className="hover:text-purple-600">Home</a>
          <a href="#" className="hover:text-purple-600">Destinations</a>
          <a href="#" className="hover:text-purple-600">Tours</a>
          <a href="#" className="hover:text-purple-600">Contact</a>
        </nav>
        <button className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-500">
          Book Now
        </button>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20">
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Explore the <span className="text-pink-500">World</span> with Us
          </h2>
          <p className="text-lg text-gray-600 max-w-md">
            Discover breathtaking destinations, hidden gems, and unforgettable adventures tailored for you.
          </p>
          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-500">
              Start Journey
            </button>
            <button className="px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-600 hover:text-white">
              Learn More
            </button>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" 
            alt="Beach Travel"
            className="w-96 rounded-2xl shadow-lg border-4 border-purple-300"
          />
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="px-10 py-20">
        <h3 className="text-3xl font-bold text-center text-purple-600 mb-10">Top Destinations</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Destination 1 */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:scale-105 transition border border-purple-100">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1"
              alt="Paris"
              className="rounded-lg mb-4"
            />
            <h4 className="text-xl font-bold text-pink-500">Paris, France</h4>
            <p className="text-gray-600 mt-2">Romantic vibes & iconic Eiffel Tower views.</p>
          </div>
          {/* Destination 2 */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:scale-105 transition border border-purple-100">
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
              alt="Maldives"
              className="rounded-lg mb-4"
            />
            <h4 className="text-xl font-bold text-pink-500">Maldives</h4>
            <p className="text-gray-600 mt-2">Crystal-clear waters & white sand beaches.</p>
          </div>
          {/* Destination 3 */}
          <div className="bg-white rounded-xl p-6 shadow-lg hover:scale-105 transition border border-purple-100">
            <img 
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
              alt="Switzerland"
              className="rounded-lg mb-4"
            />
            <h4 className="text-xl font-bold text-pink-500">Switzerland</h4>
            <p className="text-gray-600 mt-2">Snowy Alps and magical landscapes await.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-600 py-6 text-center text-white text-sm">
        © {new Date().getFullYear()} WanderLust Travel. All rights reserved.
      </footer>
    </div>
  );
}
