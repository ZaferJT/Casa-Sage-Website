import Link from 'next/link';
import ImageGallery from '@/components/ImageGallery';

// Generate image list - 25.jpg as main, then floor plan, then other images
const images = [
  '25.jpg', // Main featured image
  'all_floors_5700_etiwanda_avenue_252_tarzana_without_dim.jpg',
  '1.jpg',
  '2.jpg',
  '3.jpg',
  '4.jpg',
  '51.jpg'
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Airbnb Style */}
      <section className="pt-20 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 mb-6 leading-tight">
                Stay at Casa Sage
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                A beautifully designed apartment in the heart of the city. Perfect for your next getaway.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/book"
                  className="bg-[#BCB88A] text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-[#9A9770] transition-colors text-center"
                >
                  Check availability
                </Link>
                <Link
                  href="/guide"
                  className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg text-base font-medium hover:border-gray-900 transition-colors text-center"
                >
                  View guide
                </Link>
              </div>
            </div>
            <ImageGallery images={images} showAll={false} />
          </div>
        </div>
      </section>

      {/* Where you sleep Section */}
      <section className="py-16 px-6 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8">Where you sleep</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Bedroom 1', image: '4.jpg' },
              { name: 'Bedroom 2', image: '10.jpg' },
              { name: 'Bedroom 3', image: '19.jpg' },
            ].map((bedroom) => (
              <div key={bedroom.name} className="relative group cursor-pointer">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={`/images/etiwanda/${bedroom.image}`}
                    alt={bedroom.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{bedroom.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Airbnb Style */}
      <section className="py-16 px-6 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="mb-4">
                <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Prime location</h3>
              <p className="text-gray-600 leading-relaxed">Centrally located with easy access to attractions and amenities</p>
            </div>
            <div>
              <div className="mb-4">
                <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fully equipped</h3>
              <p className="text-gray-600 leading-relaxed">Everything you need for a comfortable stay, from kitchen to entertainment</p>
            </div>
            <div>
              <div className="mb-4">
                <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 support</h3>
              <p className="text-gray-600 leading-relaxed">Round-the-clock assistance for any questions or concerns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section - Airbnb Style */}
      <section className="py-16 px-6 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">What this place offers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'WiFi', icon: '📶' },
              { name: 'Air conditioning', icon: '❄️' },
              { name: 'Heating', icon: '🔥' },
              { name: 'Kitchen', icon: '🍳' },
              { name: 'Washer', icon: '🧺' },
              { name: 'Free parking', icon: '🅿️' },
              { name: 'TV', icon: '📺' },
              { name: 'Workspace', icon: '💻' },
            ].map((amenity) => (
              <div key={amenity.name} className="flex items-center space-x-3">
                <span className="text-2xl">{amenity.icon}</span>
                <span className="text-gray-700 font-medium">{amenity.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Airbnb Style */}
      <section className="py-16 px-6 border-t border-gray-200 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">Ready to book?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Book directly and save on booking fees
          </p>
          <Link
            href="/book"
            className="inline-block bg-[#BCB88A] text-white px-8 py-3 rounded-lg text-base font-medium hover:bg-[#9A9770] transition-colors"
          >
            Check availability
          </Link>
        </div>
      </section>
    </div>
  );
}
