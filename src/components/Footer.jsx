import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-white text-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">


        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-900">
            &copy; 2025 FlatbookAI. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-900 hover:text-gray-950 transition-colors">
              Twitter
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-950 transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-950 transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer