import { IoFlower } from "react-icons/io5";

export default function AboutPage() {
  return (
    <div className="px-8 py-12">
      {/* Our Story Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16">
        {/* Image */}
        <img
          src="/images/fafa.png"
          alt="Our Story"
          className="w-full h-96 object-cover rounded-lg shadow-md"
        />

        {/* Text */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">OUR STORY</h2>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Crafting Your Look, Our Way
          </h3>
          <p className="text-gray-600 mb-6">
            We are dedicated to more than just selling clothes. From selecting
            the finest fabrics to designing unique silhouettes, our process is
            driven by commitment to style and substance. We draw inspiration
            from global trends.
          </p>
          <p className="text-gray-600 mb-6">
            Every piece is curated to be versatile and timeless, perfectly
            tailored to your unique taste. Join us in our journey to make
            everyday style extraordinary.
          </p>
          <a
            href="/shop"
            className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Explore The Collection
          </a>
        </div>
      </section>

      {/* Our Pillars Section */}
      <section className="text-center mb-16">
        <h2 className="text-2xl font-bold text-white-900 mb-8">Our Pillars</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pillar 1 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-green-600 text-4xl mb-4">
                <IoFlower />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Curated Selection
            </h3>
            <p className="text-gray-600">Only the best pieces</p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-green-600 text-4xl mb-4">🧵</div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Quality Craftsmanship
            </h3>
            <p className="text-gray-600">Built to last</p>
          </div>
        </div>

        <a
          href="/team"
          className="mt-10 inline-block bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Meet the Team
        </a>
      </section>
    </div>
  );
}