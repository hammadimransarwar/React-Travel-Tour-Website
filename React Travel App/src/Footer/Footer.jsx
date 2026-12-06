
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 px-6">

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        <div>
          <h2 className="text-2xl font-bold mb-3">
            Travel App
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Discover amazing destinations and create unforgettable memories with us.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-3">
            Quick Links
          </h3>

          <div className="flex flex-col gap-2 text-gray-400 text-sm">
            <Link to="/" className="hover:text-white">Home</Link>
            <Link to="/gallery" className="hover:text-white">Gallery</Link>
            <Link to="/about" className="hover:text-white">About</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-3">
            Contact Us
          </h3>

          <p className="text-gray-400 text-sm">Email: info@travelapp.com</p>
          <p className="text-gray-400 text-sm mt-2">Phone: +92 300 1234567</p>
          <p className="text-gray-400 text-sm mt-2">Pakistan</p>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-8 pt-5 text-center">
        <p className="text-gray-400 text-sm">
          © 2026 Travel App. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}
