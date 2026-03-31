"use client"; // Needed for hooks in Next.js App Router
import { useState, useEffect } from "react";

const images = [
  "/images/fafa.png",
  "/images/men.png",
  "/images/ppp.png",
  "/images/ghvj.png",
];

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Change background every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${images[currentIndex]})` }}
      >
        <div className="  w-full h-full flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h1 className="text-4xl font-extrabold mb-4">
              Elevate Your Everyday Look
            </h1>
            <p className="text-lg mb-6">
              Explore our curated collection of stylish clothing and accessories
              tailored to your unique taste.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="/shop"
                className="bg-white text-black px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
              >
                Shop Now
              </a>
              <a
                href="/shop?new=true"
                className="border border-white text-white px-6 py-2 rounded-lg font-semibold hover:bg-white hover:text-black transition"
              >
                New Arrivals
              </a>
            </div>
          </div>
        </div>
      </div>
       <section className="bg-yellow-100 py-10 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
           Spring Collection - 30% OFF
        </h2>
        <p className="text-gray-700 mb-6">
          Refresh your wardrobe with our latest arrivals, designed for the season.
        </p>
        <a
          href="/shop?collection=spring"
          className="bg-black text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800 transition"
        >
          Explore Now
        </a>
      </section>


      {/* Cards Section */}
      <section className="px-8 py-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Customer Trends</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="/images/fafa.png"
              alt="Effortless Style"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-bold text-gray-900">Effortless Style</h3>
              <p className="text-gray-600 text-sm mt-2">
                Casual looks that transition seamlessly from day to night.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="/images/men.png"
              alt="Timeless Grace"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-bold text-gray-900">Timeless Grace</h3>
              <p className="text-gray-600 text-sm mt-2">
                Elegant pieces designed to last beyond the season.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="/images/ppp.png"
              alt="Signature Look"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-bold text-gray-900">The Signature Look</h3>
              <p className="text-gray-600 text-sm mt-2">
                Bold outfits that make a statement wherever you go.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="/images/ghvj.png"
              alt="Trending Now"
              className="w-full h-56 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-bold text-gray-900">Trending Now</h3>
              <p className="text-gray-600 text-sm mt-2">
                Discover what’s hot this season and stay ahead of the curve.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}