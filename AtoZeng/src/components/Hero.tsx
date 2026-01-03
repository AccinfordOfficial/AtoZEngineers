import { useState, useRef, useEffect } from 'react';
import { ArrowRight, Mail, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        setIsFormVisible(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute -right-[40%] -top-[30%] w-[80%] h-[80%] rounded-full bg-blue-100 dark:bg-blue-900/20 blur-3xl opacity-70 dark:opacity-30" />
        <div className="absolute -left-[40%] -bottom-[30%] w-[80%] h-[80%] rounded-full bg-emerald-100 dark:bg-emerald-900/20 blur-3xl opacity-70 dark:opacity-30" />
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <span className="inline-block py-1 px-4 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-sm font-medium mb-4 animate-fadeIn">
            Introducing Nova 1.0
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-emerald-600 dark:from-blue-400 dark:to-emerald-400 leading-tight animate-fadeInUp">
            Build remarkable digital experiences that people love
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8 animate-fadeInUp animation-delay-100">
            Create stunning websites with our intuitive platform. Design, develop, and deploy with ease — no coding experience required.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fadeInUp animation-delay-200">
           // In your Hero section button:
          <Link to="/contact" className="btn-primary get-started-cta inline-flex items-center">
            Get Started
            <ArrowRight className="ml-2 w-5 h-5 arrow-animate" />
          </Link>
            <a 
              href="#features" 
              className="bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border border-gray-300 dark:border-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all inline-flex items-center justify-center"
            >
              Learn More
            </a>
          </div>
        </div>
        
        <div className="mt-20 animate-fadeInUp animation-delay-300">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800">
            <img 
              src="https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg" 
              alt="Dashboard preview" 
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="font-medium text-xl">Modern Dashboard Interface</p>
                <p className="text-gray-300">Intuitive and powerful analytics at a glance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mail Icon Trigger */}
      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className="fixed right-0 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-l-lg shadow-lg transition-all z-50"
        aria-label="Toggle contact form"
      >
        {isFormVisible ? <X size={24} /> : <Mail size={24} />}
      </button>

      {/* Sliding Contact Form */}
      <div
        ref={formRef}
        className={`fixed top-1/2 -translate-y-1/2 right-0 w-full max-w-md bg-white dark:bg-gray-800 shadow-2xl rounded-l-xl transition-transform duration-300 ease-in-out transform ${
          isFormVisible ? 'translate-x-0' : 'translate-x-full'
        } z-40`}
      >
        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Get in Touch</h3>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="How can we help you?"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
            >
              Send Message
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;