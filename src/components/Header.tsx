import { Phone, Mail, Facebook, Twitter, Instagram, Youtube, ChevronDown } from 'lucide-react';
import { useState } from 'react';

function Header() {
  const [showInfoDropdown, setShowInfoDropdown] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50">
      <div className="bg-[#0a5c4a] text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+254704281000" className="flex items-center gap-2 hover:text-gray-200 transition">
              <Phone size={16} />
              <span>+254 704281000</span>
            </a>
            <a href="mailto:info@azimapropertiesltd.com" className="flex items-center gap-2 hover:text-gray-200 transition">
              <Mail size={16} />
              <span>info@azimapropertiesltd.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-200 transition">
              <Facebook size={18} />
            </a>
            <a href="#" className="hover:text-gray-200 transition">
              <Twitter size={18} />
            </a>
            <a href="#" className="hover:text-gray-200 transition">
              <Instagram size={18} />
            </a>
            <a href="#" className="hover:text-gray-200 transition">
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>

      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <img src="/logo.svg" alt="Azima Properties Ltd" className="h-12" />
              <span className="ml-2 text-xl font-bold text-[#0a5c4a]">
                azima<br />
                <span className="text-sm font-normal">PROPERTIES LTD</span>
              </span>
            </div>

            <div className="flex items-center gap-8">
              <a href="#home" className="text-gray-800 hover:text-[#0a5c4a] font-medium transition">
                Home
              </a>
              <a href="#about" className="text-gray-800 hover:text-[#0a5c4a] font-medium transition">
                About Us
              </a>
              <a href="#properties" className="text-gray-800 hover:text-[#0a5c4a] font-medium transition">
                Properties
              </a>
              <a href="#buy-build" className="text-gray-800 hover:text-[#0a5c4a] font-medium transition">
                Buy and Build
              </a>

              <div className="relative">
                <button
                  onClick={() => setShowInfoDropdown(!showInfoDropdown)}
                  className="flex items-center gap-1 text-gray-800 hover:text-[#0a5c4a] font-medium transition"
                >
                  Information Center
                  <ChevronDown size={18} />
                </button>
                {showInfoDropdown && (
                  <div className="absolute top-full mt-2 right-0 bg-white shadow-lg rounded-lg py-2 w-56">
                    <a href="#market-reports" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition">
                      Market Reports
                    </a>
                    <a href="#investment-guide" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition">
                      Investment Guide
                    </a>
                    <a href="#legal-documents" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition">
                      Legal Documents
                    </a>
                    <a href="#faqs" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition">
                      FAQs
                    </a>
                  </div>
                )}
              </div>

              <a href="#diaspora" className="text-gray-800 hover:text-[#0a5c4a] font-medium transition">
                Diaspora
              </a>
              <a href="#blogs" className="text-gray-800 hover:text-[#0a5c4a] font-medium transition">
                Blogs
              </a>
              <a href="#contact" className="text-gray-800 hover:text-[#0a5c4a] font-medium transition">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
