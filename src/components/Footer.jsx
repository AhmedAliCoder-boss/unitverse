function Footer() {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-auto" role="contentinfo">
      <div className="px-4 py-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* About Section */}
            <div>
              <h3 className="font-bold text-white mb-3">UnitVerse</h3>
              <p className="text-sm text-gray-400">
                A comprehensive unit converter supporting 42+ categories with 500+ unit conversions. Fast, accurate, and easy to use.
              </p>
            </div>

            {/* Features Section */}
            <div>
              <h3 className="font-bold text-white mb-3">Features</h3>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• Real-time conversion</li>
                <li>• Conversion history</li>
                <li>• Save favorites</li>
                <li>• Secure local storage</li>
              </ul>
            </div>

            {/* Categories Section */}
            <div>
              <h3 className="font-bold text-white mb-3">Categories</h3>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• Length, Weight, Temperature</li>
                <li>• Volume, Area, Time</li>
                <li>• Speed, Data, Currency</li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2024 UnitVerse. All rights reserved.
            </p>
            <nav aria-label="Footer navigation">
              <div className="flex gap-4 text-sm text-gray-400">
                <a href="/privacy" className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
                  Privacy Policy
                </a>
                <a href="/terms" className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
                  Terms of Service
                </a>
                <a href="/contact" className="hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
                  Contact
                </a>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
