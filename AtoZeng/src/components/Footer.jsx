import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4"><Link to="/"><img src="../../images/Logo_white.png"/></Link></h3>
            <p className="text-gray-400">
              Excellence in engineering solutions since establishment
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Services</Link></li>
              <li><Link to="/projects" className="text-gray-400 hover:text-white">Projects</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-400 hover:text-white">Mechanical Contracting</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Sugar Factory Solutions</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Co-Gen & Power Plant Services</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white">Piping & Tank Fabrication</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Shop No 3/4, Ground Floor, Tirumala Park, Sahyadri Nagar ,
                Sangli , Pin 416 416. Maharashtra, India</li>
              <li>Phone: +91 99227 57555 | 9284597134</li>
              <li>Email: info@atozeng.in</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} A TO Z Engineers & Erectors, Maharastra, India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;