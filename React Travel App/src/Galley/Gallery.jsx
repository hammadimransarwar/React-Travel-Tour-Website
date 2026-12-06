
export default function Gallery() {
  const images = [
    {
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
      name: "Bali, Indonesia"
    },
    {
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
      name: "Paris, France"
    },
    {
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      name: "Hunza Valley, Pakistan"
    },
    {
      image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
      name: "Italy"
    },
    {
      image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390",
      name: "New York, USA"
    },
    {
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
      name: "Dubai, UAE"
    }
  ];

  return (
    <section className="pt-28 pb-16 px-6 bg-gray-50 min-h-screen">

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800">
          Our Travel Gallery
        </h1>

        <p className="text-gray-500 mt-4 text-base md:text-lg">
          Explore beautiful destinations and get inspired for your next adventure.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {images.map((item, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-xl shadow-lg"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40 flex items-end p-5">
              <h3 className="text-white text-xl font-bold">
                {item.name}
              </h3>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}
