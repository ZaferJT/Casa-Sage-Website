export default function GuidePage() {
  return (
    <div className="min-h-screen bg-white pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-semibold text-gray-900 mb-2">Welcome to Casa Sage</h1>
          <p className="text-lg text-gray-600">Your complete guide to Apartment 252</p>
        </div>

        {/* Quick Access Information */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick access information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                <span className="mr-2">📶</span>
                Wi-Fi
              </h3>
              <p className="text-sm text-gray-600 mb-1">Network:</p>
              <p className="font-mono text-lg font-semibold text-gray-900 mb-3">ZJT</p>
              <p className="text-sm text-gray-600 mb-1">Password:</p>
              <p className="font-mono text-lg font-semibold text-gray-900">5700etiwanda</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium text-gray-900 mb-3 flex items-center">
                <span className="mr-2">🚪</span>
                Gate / Pool / Laundry Code
              </h3>
              <p className="font-mono text-3xl font-semibold text-gray-900">6246</p>
            </div>
          </div>
        </div>

        {/* Getting There */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="text-3xl mr-3">🗺️</span>
            Getting to Your Apartment
          </h2>
          
          <div className="space-y-8">
            {/* Option 1 */}
            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Option 1: If the Garage Gate Is OPEN
              </h3>
              <ol className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-3">1.</span>
                  <span>Drive through the garage gate and continue straight ~300 feet</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-3">2.</span>
                  <span>Before the road curves left, look to your right → <strong>Tandem parking spot #295</strong>. Park there</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-3">3.</span>
                  <span>With the parking spot behind you, walk northwest (slightly left)</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-3">4.</span>
                  <span>You'll see a path between two buildings → walk through it and take the first left</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-3">5.</span>
                  <span>The building will be on your left. Go to the walkway in the middle</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-3">6.</span>
                  <span><strong>Apartment 252</strong> is located on the upper-right corner</span>
                </li>
              </ol>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>💡 Tip:</strong> A keypad code has been assigned to you for entry. The garage gate clicker is inside the apartment — feel free to keep it in your car.
                </p>
              </div>
            </div>

            {/* Option 2 */}
            <div className="border-l-4 border-green-600 pl-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Option 2: If the Garage Gate Is CLOSED
              </h3>
              <ol className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="font-bold text-green-600 mr-3">1.</span>
                  <span>Park your car temporarily outside</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-green-600 mr-3">2.</span>
                  <span>Walk ~100 feet to the pedestrian gate</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-green-600 mr-3">3.</span>
                  <span>Enter code <strong className="font-mono">#6246</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-green-600 mr-3">4.</span>
                  <span>Walk straight — mailboxes on your left, pool ahead</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-green-600 mr-3">5.</span>
                  <span>With mailboxes behind you, walk straight and take a quick left around the pool</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-green-600 mr-3">6.</span>
                  <span>The building on your right is yours. The walkway is in the middle</span>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-green-600 mr-3">7.</span>
                  <span><strong>Apartment 252</strong> is on the upper-right corner</span>
                </li>
              </ol>
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>💡 Tip:</strong> Same keypad code applies. Garage clicker is inside the unit.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* House Rules */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="text-3xl mr-3">🏠</span>
            House Rules
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
              <span className="text-2xl">🔇</span>
              <div>
                <p className="font-semibold text-gray-900">Quiet Hours</p>
                <p className="text-sm text-gray-600">6 AM – 10 PM</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
              <span className="text-2xl">🚭</span>
              <div>
                <p className="font-semibold text-gray-900">No Smoking</p>
                <p className="text-sm text-gray-600">Indoors only</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
              <span className="text-2xl">🐾</span>
              <div>
                <p className="font-semibold text-gray-900">No Pets</p>
                <p className="text-sm text-gray-600">Please respect this rule</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
              <span className="text-2xl">👥</span>
              <div>
                <p className="font-semibold text-gray-900">Visitors</p>
                <p className="text-sm text-gray-600">Please inform host</p>
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-gray-700">Thanks for keeping the building peaceful 🌟</p>
          </div>
        </div>

        {/* House Manual */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="text-3xl mr-3">📘</span>
            House Manual
          </h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                <span className="mr-2">🌬️</span>
                Air Conditioning
              </h3>
              <p className="text-gray-700">AC automatically turns off if balcony or front door remain open for 5+ minutes.</p>
            </div>

            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                <span className="mr-2">🧼</span>
                Kitchen
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Fully equipped kitchen</li>
                <li>Coffee + essentials provided</li>
                <li>Dishwasher tabs under the sink</li>
              </ul>
            </div>

            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                <span className="mr-2">🧺</span>
                Laundry
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Located past the pool on the right</li>
                <li>Use CSCpay Mobile app or credit card</li>
                <li>Gate code: <strong className="font-mono">6246</strong></li>
              </ul>
            </div>

            <div className="border-l-4 border-orange-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                <span className="mr-2">💻</span>
                Office Space
              </h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Dedicated upstairs office</li>
                <li>Plug-and-play monitor for your laptop</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Local Recommendations */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="text-3xl mr-3">🍽️</span>
            Local Recommendations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">🍔</span>
                Restaurants
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• The Habit Burger Grill</li>
                <li>• Buca di Beppo (Encino)</li>
                <li>• Sushi Yuzu</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">🛒</span>
                Grocery Stores
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Whole Foods</li>
                <li>• Ralphs</li>
                <li>• Trader Joe's</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">🌳</span>
                Parks & Outdoors
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Tarzana Recreation Center</li>
                <li>• Mulholland Gateway Park</li>
                <li>• Lake Balboa Park</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Add-On Upgrades */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="text-3xl mr-3">💎</span>
            Add-On Upgrades
          </h2>
          <p className="text-gray-600 mb-6">Message me anytime to request:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
              <p className="font-semibold text-gray-900">Early Check-In</p>
              <p className="text-2xl font-bold text-blue-600">$45</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
              <p className="font-semibold text-gray-900">Late Checkout</p>
              <p className="text-2xl font-bold text-green-600">$45</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-lg">
              <p className="font-semibold text-gray-900">Mid-Stay Cleaning</p>
              <p className="text-2xl font-bold text-purple-600">$85</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg">
              <p className="font-semibold text-gray-900">Romantic Setup</p>
              <p className="text-sm text-gray-600 mb-1">roses, candles, sparkling wine</p>
              <p className="text-2xl font-bold text-pink-600">$175</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg">
              <p className="font-semibold text-gray-900">Linen Refresh</p>
              <p className="text-2xl font-bold text-yellow-600">$45</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg">
              <p className="font-semibold text-gray-900">Luggage Storage</p>
              <p className="text-2xl font-bold text-teal-600">$20</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg">
              <p className="font-semibold text-gray-900">Extra Parking</p>
              <p className="text-sm text-gray-600 mb-1">if available</p>
              <p className="text-2xl font-bold text-orange-600">$15/day</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg">
              <p className="font-semibold text-gray-900">LAX Pick Up/Drop Off</p>
              <p className="text-sm text-gray-600 mb-1">Large SUV</p>
              <p className="text-2xl font-bold text-indigo-600">$175</p>
            </div>
          </div>
        </div>

        {/* Returning Guests */}
        <div className="bg-[#BCB88A] text-white border border-gray-200 rounded-xl p-8">
          <h2 className="text-3xl font-bold mb-4 flex items-center">
            <span className="text-3xl mr-3">🎉</span>
            Thanks for Staying at Casa Sage!
          </h2>
          <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
            <h3 className="text-xl font-semibold mb-3">Returning guests always get:</h3>
            <ul className="space-y-2 text-white/90">
              <li className="flex items-start">
                <span className="mr-2">✓</span>
                <span>Early check-in upgrade</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">OR</span>
                <span>10% off weekday stays</span>
              </li>
            </ul>
            <p className="mt-4 text-lg">Hope to host you again soon 🌿</p>
          </div>
        </div>

        {/* Support Section */}
        <div className="mt-8 bg-white border border-gray-200 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Need Help?</h2>
          <p className="text-gray-600 mb-6">We're here to help! Contact us anytime during your stay.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/book"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Book Your Stay
            </a>
            <a
              href="/check-in"
              className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors border-2 border-gray-300"
            >
              Check-In Guide
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

