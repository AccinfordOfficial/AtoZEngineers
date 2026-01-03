import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/projects', label: 'Projects' },
    { path: '/clients', label: 'Clients' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <>
     

        <div className="topbar-custom text-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-10">
            {/* Left: Contact Info */}
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <Phone size={16} className="mr-1" />
                <a href="tel:9922757555" className="hover:underline text-white">+91 9922757555 | +91 9284597134</a>
              </span>
              <span className="flex items-center space-x-1">
                <Mail size={16} className="mr-1" />
                <a href="mailto:info@example.com" className="hover:underline text-white">info@atozeng.in</a>
              </span>
            </div>
            {/* Right: Social Media */}
            <div className="flex items-center space-x-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook size={18} className="hover:text-blue-300 text-white" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter size={18} className="hover:text-blue-300 text-white" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} className="hover:text-blue-300 text-white" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={18} className="hover:text-pink-300 text-white" />
              </a>
            </div>
          </div>
        </div>


     
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20"> {/* Increased height */}
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-bold text-gray-800"> {/* Larger logo text */}
                  <a href="/"><img src="../../images/Logo.png" /></a>
                </span>
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link px-4 py-2 rounded-md text-xl font-semibold transition-all duration-300
                  ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.label}
              </Link>
              ))}
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50 focus:outline-none"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-3 rounded-md text-lg font-semibold transition-all duration-300 relative group
                    ${location.pathname === item.path
                      ? 'text-blue-700 bg-blue-100'
                      : 'text-gray-800 hover:text-blue-700 hover:bg-blue-50'
                    }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="group-hover:underline group-hover:underline-offset-8 group-hover:decoration-4 group-hover:decoration-blue-700 transition-all duration-300">
                    {item.label}
                  </span>
                  <span className="absolute left-0 -bottom-1 w-0 h-1 bg-blue-700 rounded transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

    </>
  );
}

export default Navbar;