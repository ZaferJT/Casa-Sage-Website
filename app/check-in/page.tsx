export default function CheckInPage() {
  return (
    <div className="min-h-screen bg-white pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-semibold text-gray-900 mb-2">Check-in guide</h1>
          <p className="text-lg text-gray-600">Everything you need to know for a smooth arrival</p>
        </div>

        {/* Quick Access */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick access information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium text-gray-900 mb-2">Check-in time</h3>
              <p className="text-2xl font-semibold text-gray-900 mb-1">3:00 PM</p>
              <p className="text-sm text-gray-600">Early check-in available upon request</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-medium text-gray-900 mb-2">Check-out time</h3>
              <p className="text-2xl font-semibold text-gray-900 mb-1">11:00 AM</p>
              <p className="text-sm text-gray-600">Late check-out available upon request</p>
            </div>
          </div>
        </div>

        {/* Step-by-Step Guide */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Step-by-step check-in process</h2>
          <div className="space-y-6">
            {[
              {
                step: 1,
                title: 'Receive Access Code',
                description: 'You will receive your unique access code via email and SMS 24 hours before your check-in date.',
                icon: '🔑'
              },
              {
                step: 2,
                title: 'Arrive at the Property',
                description: 'Use the address provided in your confirmation email. Parking is available on-site.',
                icon: '📍'
              },
              {
                step: 3,
                title: 'Enter the Access Code',
                description: 'Use the keypad at the main entrance or the smart lock to enter your access code.',
                icon: '⌨️'
              },
              {
                step: 4,
                title: 'Find Your Keys',
                description: 'Keys will be in the lockbox inside the entryway. The lockbox code is the same as your access code.',
                icon: '🗝️'
              },
              {
                step: 5,
                title: 'Explore Your Space',
                description: 'Take a moment to familiarize yourself with the property. A welcome guide is available on the kitchen counter.',
                icon: '🏠'
              }
            ].map((item) => (
              <div key={item.step} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                <div className="flex-shrink-0 w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center font-semibold text-base">
                  {item.step}
                </div>
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span className="text-2xl mr-2">{item.icon}</span>
                    <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Important Information */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Important information</h2>
          <div className="space-y-6">
            <div className="border-l-2 border-gray-300 pl-4">
              <h3 className="font-medium text-gray-900 mb-2">WiFi information</h3>
              <p className="text-gray-600 mb-1">Network: <code className="bg-gray-100 px-2 py-1 rounded text-sm">Rental_Guest</code></p>
              <p className="text-gray-600">Password: Available in the welcome guide</p>
            </div>
            <div className="border-l-2 border-gray-300 pl-4">
              <h3 className="font-medium text-gray-900 mb-2">Parking</h3>
              <p className="text-gray-600">Free parking is available in the designated spaces. Please display the parking permit on your dashboard.</p>
            </div>
            <div className="border-l-2 border-gray-300 pl-4">
              <h3 className="font-medium text-gray-900 mb-2">House rules</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>No smoking inside the property</li>
                <li>No parties or events without prior approval</li>
                <li>Quiet hours: 10 PM - 8 AM</li>
                <li>Maximum occupancy as stated in your booking</li>
              </ul>
            </div>
            <div className="border-l-2 border-gray-300 pl-4">
              <h3 className="font-medium text-gray-900 mb-2">Emergency contacts</h3>
              <p className="text-gray-600">Property Manager: <a href="tel:+15551234567" className="text-[#FF385C] hover:underline">+1 (555) 123-4567</a></p>
              <p className="text-gray-600">Emergency Services: 911</p>
            </div>
          </div>
        </div>

        {/* Local Area Guide */}
        <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Local Area Guide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Nearby Restaurants</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Fine Dining - 0.5 miles</li>
                <li>• Casual Eatery - 0.3 miles</li>
                <li>• Coffee Shop - 0.2 miles</li>
                <li>• Grocery Store - 0.8 miles</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Attractions</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Downtown Area - 1.2 miles</li>
                <li>• Parks & Recreation - 0.5 miles</li>
                <li>• Shopping Center - 1.5 miles</li>
                <li>• Public Transportation - 0.3 miles</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Check-Out Instructions */}
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Check-Out Instructions
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-700">Please check out by 11:00 AM on your departure date</p>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-700">Return keys to the lockbox where you found them</p>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-700">Load and start the dishwasher with any used dishes</p>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-700">Take out trash and recycling</p>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-700">Turn off all lights and adjust thermostat to 68°F</p>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-700">Lock the door behind you when leaving</p>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="mt-8 bg-blue-600 text-white border border-gray-200 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Need Help?</h2>
          <p className="text-blue-100 mb-6">We're here to help! Contact us anytime during your stay.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+15551234567"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Call Us
            </a>
            <a
              href="mailto:support@yourrental.com"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors border-2 border-white"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

