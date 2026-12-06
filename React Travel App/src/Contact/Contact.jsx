
export default function Contact() {
  return (
    <section className="pt-28 pb-16 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Contact Us
          </h1>

          <p className="text-gray-600 mt-4">
            Have questions? We'd love to hear from you!
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <form className="flex flex-col gap-5">
            <div>
              <label className="block font-semibold mb-2">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Your Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg p-3"
              ></textarea>
            </div>

            <button
              type="button"
              className="bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
