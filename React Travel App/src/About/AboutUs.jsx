
export default function About() {
  return (
    <section className="pt-28 pb-16 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          About Us
        </h1>

        <p className="text-gray-600 mt-6 text-lg leading-relaxed">
          Welcome to Travel App! We help you discover beautiful destinations,
          plan memorable trips, and explore the world with confidence.
          Our goal is to make your travel experience easy, enjoyable,
          and unforgettable.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-3">Our Mission</h2>
            <p className="text-gray-600">
              To make travelling easier and more enjoyable for everyone.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-3">Our Vision</h2>
            <p className="text-gray-600">
              To inspire people to explore new places and cultures.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-3">Why Choose Us?</h2>
            <p className="text-gray-600">
              We focus on simple planning and unforgettable travel experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
