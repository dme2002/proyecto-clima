export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <span className="text-xl font-bold text-gray-900">SkyCast</span>
            <p className="text-sm text-gray-500 mt-1">
              © 2024 SkyCast Atmospheric Systems. Data provided by OpenWeatherMap.
            </p>
          </div>
          
          <nav className="flex items-center space-x-6">
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              API Documentation
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Contact Support
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
