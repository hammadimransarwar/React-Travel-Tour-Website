
export default function ServicesCard({ image, name, description }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">

      <img
        src={image}
        alt={name}
        className="w-full h-52 object-cover"
      />

      <div className="p-5 text-center">
        <h3 className="text-xl font-bold text-gray-800">
          {name}
        </h3>

        <p className="text-gray-500 mt-2 text-sm leading-relaxed">
          {description}
        </p>
      </div>

    </div>
  );
}
