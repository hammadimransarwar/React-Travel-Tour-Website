
export default function ClientCard() {
  return (
    <section className="py-16 px-6 bg-gray-50">

      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          What Our Clients Say
        </h2>

        <p className="text-gray-500 mt-3">
          Hear about the experiences of our happy travelers
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <p className="text-gray-600 leading-relaxed">
            "Amazing experience! Everything was well organized and our trip was unforgettable."
          </p>

          <h3 className="font-bold text-gray-800 mt-5">
            Ali Ahmed
          </h3>
          <p className="text-sm text-blue-600">Hunza Traveler</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <p className="text-gray-600 leading-relaxed">
            "The booking process was easy, and the hotel arrangements were excellent."
          </p>

          <h3 className="font-bold text-gray-800 mt-5">
            Sara Khan
          </h3>
          <p className="text-sm text-blue-600">Paris Traveler</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <p className="text-gray-600 leading-relaxed">
            "Great service and beautiful destinations. I would definitely travel with them again!"
          </p>

          <h3 className="font-bold text-gray-800 mt-5">
            Usman Malik
          </h3>
          <p className="text-sm text-blue-600">Bali Traveler</p>
        </div>

      </div>
    </section>
  );
}
