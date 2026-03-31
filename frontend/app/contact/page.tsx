export default function ContactPage() {
  return (
    <div className="px-8 py-12">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p className="text-gray-700 mb-12 max-w-2xl">
        Have questions about our products, orders, or collaborations? 
        Our team is here to help. Reach out to us anytime and we'll 
        get back to you as soon as possible.
      </p>

      {/* Contact Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        {/* Left Image */}
        <img
          src="/images/fafa.png"
          alt="Contact"
          className="w-full h-[400px] object-cover rounded-lg shadow-md"
        />

        {/* Right Form */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Get In Touch With Us</h2>
          <p className="text-gray-600 mb-6">
            Got something on your mind? We're here to answer your questions.
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Your Name</label>
              <input
                type="text"
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="tel"
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                rows={4}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-green-500 focus:border-green-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Send Now
            </button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Find Us</h2>
        <div className="w-full h-[400px] rounded-lg overflow-hidden shadow-md">
          {/* Replace with actual map embed */}
         <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31897.516120134143!2d30.054530262136243!3d-2.0800038156830913!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dcab8cfde46863%3A0x1fe2e7466b68139a!2sKanzenze!5e0!3m2!1sen!2srw!4v1774962272965!5m2!1sen!2srw" width="600" height="450"  loading="lazy" ></iframe>
      </div>
      </section>

    </div>
  );
}