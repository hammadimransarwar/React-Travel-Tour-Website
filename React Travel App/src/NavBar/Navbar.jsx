
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 shadow-lg z-50">
      <div className="w-full px-3 md:px-6 flex justify-between items-center h-16">

        <h3 className="text-white text-xl md:text-2xl font-bold">
          Travel App
        </h3>

        <div className="flex gap-1 md:gap-4 text-xs md:text-sm font-bold items-center">
          <Link className="text-white px-2 md:px-4 py-2 hover:bg-white hover:text-black" to="/">Home</Link>
          <Link className="text-white px-2 md:px-4 py-2 hover:bg-white hover:text-black" to="/gallery">Gallery</Link>
          <Link className="text-white px-2 md:px-4 py-2 hover:bg-white hover:text-black" to="/about">About</Link>
          <Link className="text-white px-2 md:px-4 py-2 hover:bg-white hover:text-black " to="/contact">Contact</Link>
        </div>

      </div>
    </nav>
  );
}
