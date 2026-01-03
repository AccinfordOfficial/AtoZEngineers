import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Users, Wrench, Trophy, Send, ArrowRight, Clock, Shield, Award, Phone, Mail, X } from 'lucide-react';
import { Carousel } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Typed from 'typed.js';

function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isFormVisible, setIsFormVisible] = useState(false);
  const formRef = useRef(null);

  // Typed.js refs
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });

    // Typed.js for heading
    const typedHeading = new Typed(headingRef.current, {
      strings: [
        'ENGINEERING EXCELLENCE FOR <span class="bg_blue">INDUSTRIAL</span> SUCCESS'
      ],
      typeSpeed: 35,
      showCursor: false,
    });

    // Typed.js for paragraph
    const typedParagraph = new Typed(paragraphRef.current, {
      strings: [
        'Leading provider of comprehensive engineering solutions with expertise in erection, commissioning, and maintenance services.'
      ],
      typeSpeed: 20,
      startDelay: 1200,
      showCursor: false,
    });

    // Cleanup
    return () => {
      typedHeading.destroy();
      typedParagraph.destroy();
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (formRef.current && !formRef.current.contains(event.target)) {
        setIsFormVisible(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const stats = [
    { icon: <Building2 className="w-8 h-8 text-blue-600" />, value: '15+', label: 'Years Experience' },
    { icon: <Trophy className="w-8 h-8 text-blue-600" />, value: '200+', label: 'Projects Completed' },
    { icon: <Users className="w-8 h-8 text-blue-600" />, value: '50+', label: 'Happy Clients' },
    { icon: <Wrench className="w-8 h-8 text-blue-600" />, value: '100+', label: 'Expert Team' }
  ];

  const whyChooseUs = [
    {
      icon: <Shield className="w-12 h-12 text-blue-600" />,
      title: 'Industry Expertise',
      description: 'Over 15 years of experience in industrial engineering and solutions.'
    },
    {
      icon: <Clock className="w-12 h-12 text-blue-600" />,
      title: 'Timely Delivery',
      description: 'Committed to delivering projects on schedule without compromising quality.'
    },
    {
      icon: <Award className="w-12 h-12 text-blue-600" />,
      title: 'Quality Assurance',
      description: 'Rigorous quality control measures ensuring excellence in every project.'
    }
  ];

  const galleryImages = [
    {
      url: '../../images/awards/1.jpeg',
      title: 'Industrial Equipment Installation'
    },
    {
      url: '../../images/awards/2.jpeg',
      title: 'Power Plant Maintenance'
    },
    {
      url: '../../images/awards/3.jpeg',
      title: 'Pipeline Construction'
    },
    {
      url: '../../images/awards/4.jpeg',
      title: 'Factory Setup'
    },
    {
      url: '../../images/awards/5.jpeg',
      title: 'Factory Setup'
    },
    {
      url: '../../images/awards/6.jpeg',
      title: 'Factory Setup'
    },
    {
      url: '../../images/awards/7.jpeg',
      title: 'Factory Setup'
    },
    {
      url: '../../images/awards/8.jpeg',
      title: 'Factory Setup'
    }
  ];

  const blogPosts = [
    {
      title: 'Latest Trends in Industrial Automation',
      excerpt: 'Explore the cutting-edge developments shaping the future of industrial automation...',
      image: '../../images/awards/1.jpeg',
      date: 'Dec 15, 2023'
    },
    {
      title: 'Sustainable Manufacturing Practices',
      excerpt: 'Learn about eco-friendly approaches to modern manufacturing processes...',
      image: '../../images/awards/2.jpeg',
      date: 'Dec 10, 2023'
    },
    {
      title: 'Sustainable Manufacturing Practices',
      excerpt: 'Learn about eco-friendly approaches to modern manufacturing processes...',
      image: '../../images/awards/3.jpeg',
      date: 'Dec 10, 2023'
    },
    {
      title: 'Sustainable Manufacturing Practices',
      excerpt: 'Learn about eco-friendly approaches to modern manufacturing processes...',
      image: '../../images/awards/4.jpeg',
      date: 'Dec 10, 2023'
    },
    {
      title: 'Sustainable Manufacturing Practices',
      excerpt: 'Learn about eco-friendly approaches to modern manufacturing processes...',
      image: '../../images/awards/5.jpeg',
      date: 'Dec 10, 2023'
    },
    
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      position: 'Plant Manager',
      company: 'Sugarcane Industries Ltd.',
      testimonial: 'A TO Z Engineers has consistently delivered exceptional service. Their expertise in sugar industry equipment is unmatched.',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg'
    },
    {
      name: 'Priya Sharma',
      position: 'Technical Director',
      company: 'PowerGen Corporation',
      testimonial: 'The team\'s professionalism and technical knowledge have been crucial to our power plant\'s optimal performance.',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-gray-900">
        <div className="absolute inset-0">
          <img
            src="../../images/erectorPlant.png"
            alt="Industrial Background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font_ps">
                <span ref={headingRef}></span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                <span ref={paragraphRef}></span>
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary inline-flex items-center">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link to="/services" className="btn-primary">
                  Our Services
                </Link>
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
          className={`fixed top-1/2 -translate-y-1/2 right-0 w-full max-w-md bg-white shadow-2xl rounded-l-xl transition-transform duration-300 ease-in-out transform ${
            isFormVisible ? 'translate-x-0' : 'translate-x-full'
          } z-40`}
        >
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your phone number"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="How can we help you?"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                Send Message
                <Send className="ml-2 w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <div className="relative mb-6">
                {/* Animated background shapes */}
                <span className="absolute -left-6 -top-4 w-16 h-16 bg-blue-100 rounded-full animate-pulse z-0"></span>
                <span className="absolute left-20 -bottom-4 w-10 h-10 bg-blue-200 rounded-full animate-bounce z-0"></span>
                {/* Animated Heading */}
                <h2 className="relative text-3xl font-bold mb-2 z-10">
                  <span className="bg-gradient-to-r from-blue-500 via-blue-400 to-blue-600 bg-clip-text text-transparent animate-gradient-x inline-block px-2 py-1 rounded">
                    <span className="inline-block animate-fade-in-up main_color">WHO WE ARE?</span>
                  </span>
                </h2>
              </div>
              <p className="text-gray-600 mb-4 font-inc">
                A TO Z Engineers & Erectors is a trusted name in the field of mechanical contracting, specializing in the erection and commissioning of boilers, turbines, piping systems, and various heavy industrial structures. With a proven presence across India, we proudly serve sectors like sugar factories, pharma infrastructure, co-generation plants, bridges, refineries, and other large-scale industries.
              </p>
              <p className="text-gray-600 mb-6 font-inc">
                Our operations span multiple states including Maharashtra, Gujarat, Andhra Pradesh, Karnataka, Haryana, and Rajasthan, where we have successfully delivered complex projects with a strong focus on quality, safety, and timely execution.
              </p>
              <p className="text-gray-600 mb-6 font-inc">
                Driven by a team of experienced professionals and equipped with modern tools and technology, we tailor our services to meet the specific needs of each client. Whether it's a greenfield project or an industrial upgrade, we bring unmatched efficiency, precision, and dedication to every stage of the job.
              </p>
              <p className="text-gray-600 mb-6 font-inc">
                At A TO Z Engineers & Erectors, we don’t just complete projects—we build long-term partnerships through reliability, integrity, and performance.
              </p>
              <Link to="/about" className="btn-primary inline-flex items-center mt-4">
                Learn More
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div data-aos="fade-left">
              <img
                src="../../images/aboutus.png"
                alt="About Us"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
        {/* Extra styles for animation */}
        <style>
          {`
            @keyframes gradient-x {
              0%, 100% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
            }
            .animate-gradient-x {
              background-size: 200% 200%;
              animation: gradient-x 3s ease-in-out infinite;
            }
            @keyframes fade-in-up {
              0% { opacity: 0; transform: translateY(20px);}
              100% { opacity: 1; transform: translateY(0);}
            }
            .animate-fade-in-up {
              animation: fade-in-up 1s cubic-bezier(0.4,0,0.2,1) both;
            }
          `}
        </style>
      </section>


     <section
  className="py-16 relative overflow-hidden"
  style={{
    backgroundImage: "url('../../images/IndustrialBackground.jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    opacity: 1 // Ensures full clarity
  }}
>
  <div className="absolute inset-0 bg-white/0 pointer-events-none" /> {/* Transparent overlay for pointer-events only */}
  <div className="relative container mx-auto px-4 z-10">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {[
        {
          icon: (
            // 3D Factory
            <svg width="48" height="48" viewBox="0 0 48 48" className="mx-auto" fill="none">
              <defs>
                <linearGradient id="factory3d" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#60A5FA" />
                  <stop offset="1" stopColor="#2563EB" />
                </linearGradient>
              </defs>
              <rect x="8" y="24" width="32" height="16" rx="3" fill="url(#factory3d)" />
              <rect x="12" y="16" width="8" height="16" rx="2" fill="#dbeafe" />
              <rect x="28" y="12" width="6" height="20" rx="2" fill="#bfdbfe" />
              <rect x="36" y="20" width="4" height="8" rx="1.5" fill="#93c5fd" />
              <rect x="16" y="32" width="6" height="8" rx="1" fill="#fff" opacity="0.7" />
              <rect x="26" y="32" width="6" height="8" rx="1" fill="#fff" opacity="0.7" />
              <ellipse cx="24" cy="40" rx="16" ry="3" fill="#1e293b" opacity="0.08" />
            </svg>
          ),
          value: '15+',
          label: 'Years Experience'
        },
        {
          icon: (
            // 3D Trophy
            <svg width="48" height="48" viewBox="0 0 48 48" className="mx-auto" fill="none">
              <defs>
                <linearGradient id="trophy3d" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fbbf24" />
                  <stop offset="1" stopColor="#f59e42" />
                </linearGradient>
              </defs>
              <ellipse cx="24" cy="44" rx="12" ry="3" fill="#1e293b" opacity="0.08" />
              <rect x="18" y="36" width="12" height="4" rx="2" fill="#fde68a" />
              <rect x="20" y="32" width="8" height="6" rx="2" fill="#fbbf24" />
              <rect x="14" y="8" width="20" height="20" rx="10" fill="url(#trophy3d)" />
              <rect x="8" y="12" width="4" height="10" rx="2" fill="#fbbf24" />
              <rect x="36" y="12" width="4" height="10" rx="2" fill="#fbbf24" />
              <circle cx="24" cy="18" r="6" fill="#fff" opacity="0.7" />
            </svg>
          ),
          value: '200+',
          label: 'Projects Completed'
        },
        {
          icon: (
            // 3D Users/Team
            <svg width="48" height="48" viewBox="0 0 48 48" className="mx-auto" fill="none">
              <defs>
                <linearGradient id="users3d" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38bdf8" />
                  <stop offset="1" stopColor="#2563eb" />
                </linearGradient>
              </defs>
              <ellipse cx="24" cy="44" rx="14" ry="3" fill="#1e293b" opacity="0.08" />
              <circle cx="16" cy="20" r="6" fill="url(#users3d)" />
              <circle cx="32" cy="20" r="6" fill="url(#users3d)" />
              <circle cx="24" cy="14" r="7" fill="#dbeafe" />
              <rect x="10" y="28" width="28" height="8" rx="4" fill="#bfdbfe" />
              <rect x="18" y="36" width="12" height="4" rx="2" fill="#93c5fd" />
            </svg>
          ),
          value: '50+',
          label: 'Happy Clients'
        },
        {
          icon: (
            // 3D Wrench/Tools
            <svg width="48" height="48" viewBox="0 0 48 48" className="mx-auto" fill="none">
              <defs>
                <linearGradient id="wrench3d" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#818cf8" />
                  <stop offset="1" stopColor="#2563eb" />
                </linearGradient>
              </defs>
              <ellipse cx="24" cy="44" rx="12" ry="3" fill="#1e293b" opacity="0.08" />
              <rect x="20" y="10" width="8" height="24" rx="4" fill="url(#wrench3d)" transform="rotate(30 24 22)" />
              <circle cx="24" cy="12" r="6" fill="#dbeafe" />
              <rect x="22" y="32" width="4" height="8" rx="2" fill="#bfdbfe" />
            </svg>
          ),
          value: '100+',
          label: 'Expert Team'
        }
      ].map((stat, index) => (
        <div
          key={index}
          className="text-center"
          data-aos="fade-up"
          data-aos-delay={index * 100}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-lg mb-4">
            {stat.icon}
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
          <div className="text-white">{stat.label}</div>
        </div>
      ))}
    </div>
  </div>
</section>


      

{/* Company Info Animated Cards Section */}
<section className="py-16 bg-gradient-to-br from-blue-50 via-white to-blue-100">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center mb-12 font-hero-heading text-blue-900">
      COMPANY AT A GLANCE
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {/* Card 1 */}
      <div
        className="group relative bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100 p-8 flex flex-col items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        data-aos="fade-up"
        data-aos-delay="0"
      >
        <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-tr from-blue-200 via-blue-100 to-blue-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500 z-0"></div>
        <div className="relative z-10 flex flex-col items-center">
          <span className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-700 shadow group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <Wrench className="w-8 h-8" />
          </span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">Nature of Business</h3>
          <p className="text-blue-700 font-bold text-center text-base">Service Provider</p>
        </div>
      </div>
      {/* Card 2 */}
      <div
        className="group relative bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100 p-8 flex flex-col items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-tr from-blue-200 via-blue-100 to-blue-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500 z-0"></div>
        <div className="relative z-10 flex flex-col items-center">
          <span className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-700 shadow group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <Users className="w-8 h-8" />
          </span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">Total Employees</h3>
          <p className="text-blue-700 font-bold text-center text-base">1000+ People</p>
        </div>
      </div>
      {/* Card 3 */}
      <div
        className="group relative bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100 p-8 flex flex-col items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-tr from-blue-200 via-blue-100 to-blue-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500 z-0"></div>
        <div className="relative z-10 flex flex-col items-center">
          <span className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-700 shadow group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <Clock className="w-8 h-8" />
          </span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">Year of Establishment</h3>
          <p className="text-blue-700 font-bold text-center text-base">2011</p>
        </div>
      </div>
      {/* Card 4 */}
      <div
        className="group relative bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100 p-8 flex flex-col items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-tr from-blue-200 via-blue-100 to-blue-50 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500 z-0"></div>
        <div className="relative z-10 flex flex-col items-center">
          <span className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-700 shadow group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <Award className="w-8 h-8" />
          </span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">Legal Status of Firm</h3>
          <p className="text-blue-700 font-bold text-center text-base">Partnership</p>
        </div>
      </div>
      {/* Card 5 */}
      
    </div>
  </div>
</section>

  <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">OUR MEDIA GALLERY</h2>
          <div>
            <Carousel
              indicators={galleryImages.length > 1}
              controls={galleryImages.length > 1}
              interval={4000}
              fade
              className="rounded-lg shadow-lg max-w-7xl mx-auto"
            >
              {galleryImages.map((image, index) => (
                <Carousel.Item key={index}>
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-97 object-cover rounded-lg"
                  />
                  <Carousel.Caption className="bg-black/50 rounded p-2">
                    <h3 className="text-white font-semibold">{image.title}</h3>
                  </Carousel.Caption>
                </Carousel.Item>
              ))}
            </Carousel>
          </div>
        </div>
      </section>
     

<section className="py-16 bg-white">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center mb-12">WHY CHOOSE US</h2>
    <div className="grid md:grid-cols-3 gap-8">
      {whyChooseUs.map((item, index) => (
        <div
          key={index}
          className="group relative bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100"
          data-aos="fade-up"
          data-aos-delay={index * 100}
        >
          {/* Animated background accent */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-tr from-blue-100 via-blue-200 to-blue-50 rounded-full opacity-60 group-hover:scale-110 transition-transform duration-500 z-0"></div>
          <div className="relative z-10 flex flex-col items-center p-8">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 mb-6 shadow group-hover:bg-blue-900 transition-colors duration-300">
              <span className="text-blue-600 text-4xl group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-3 font-hero-heading text-gray-900 group-hover:text-blue-700 transition-colors duration-300">
              {item.title}
            </h3>
            <p className="text-gray-600 text-center leading-relaxed">{item.description}</p>
          </div>
          {/* Animated border accent */}
          <span className="absolute left-0 bottom-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </div>
      ))}
    </div>
  </div>
</section>

      
   

      
      {/* Nation Tax Market Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">OUR AWARDS</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div data-aos="fade-right" className="flex flex-col items-center">
              <h2 className="text-2xl font-bold text-blue-900 mb-4 text-center font-hero-heading">
                Nation Tax Market
              </h2>
              <div className="text-lg font-semibold text-gray-700 mb-6 text-center">
                From Government of India Ministry of Finance (2022-2023)
              </div>
              <img
                src="/images/awards/award1.png"
                alt="Nation Tax Market Certificate Left"
                className="rounded-lg shadow-lg max-w-lg w-full"
              />
            </div>
            {/* Right Side */}
            <div data-aos="fade-left" className="flex flex-col items-center">
              <h2 className="text-2xl font-bold text-blue-900 mb-4 text-center font-hero-heading">
                Nation Tax Market
              </h2>
              <div className="text-lg font-semibold text-gray-700 mb-6 text-center">
                From Government of India Ministry of Finance (2023-2024)
              </div>
              <img
                src="/images/awards/award2.png"
                alt="Nation Tax Market Certificate Right"
                className="rounded-lg shadow-lg max-w-lg w-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
    

{/* Blog Section */}
<section className="py-16 bg-white">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center mb-12">Latest Articles</h2>
    <div>
      <Carousel
        indicators={blogPosts.length > 3}
        controls={blogPosts.length > 3}
        interval={null} // Only slide on arrow click, not auto
        fade={false}
        className="max-w-5xl mx-auto"
        nextLabel="Next"
        prevLabel="Previous"
      >
        {Array.from({ length: Math.ceil(blogPosts.length / 3) }).map((_, slideIdx) => (
          <Carousel.Item key={slideIdx}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogPosts
                .slice(slideIdx * 3, slideIdx * 3 + 3)
                .map((post, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 rounded-lg overflow-hidden shadow"
                    data-aos="fade-up"
                    data-aos-delay={idx * 100}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="text-sm text-gray-500 mb-2">{post.date}</div>
                      <h3 className="text-xl font-semibold mb-3">{post.title}</h3>
                      <p className="text-gray-600 mb-4">{post.excerpt}</p>
                      <Link to="/blog" className="text-blue-600 hover:text-blue-700 inline-flex items-center">
                        Read More
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              {/* Fill empty columns if needed for last slide */}
              {blogPosts.length % 3 !== 0 && slideIdx === Math.floor(blogPosts.length / 3) &&
                Array.from({ length: 3 - (blogPosts.length % 3) }).map((_, i) => (
                  <div key={`empty-${i}`} className="hidden md:block" />
                ))}
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  </div>
</section>



      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <p className="text-gray-600 mb-6 italic">"{testimonial.testimonial}"</p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600">{testimonial.position}</p>
                    <p className="text-gray-600">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
     <section
  className="relative py-20 bg-gray-900 overflow-hidden"
  style={{
    backgroundImage: "url('../../images/awards/2.jpeg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-900/90 z-0"></div>
  <div className="relative container mx-auto px-4 z-10 flex flex-col md:flex-row items-center justify-between gap-12">
    {/* Contact Info */}
    <div className="flex-1 text-white space-y-8" data-aos="fade-right">
      <h2 className="text-4xl md:text-5xl font-bold mb-4 font-hero-heading animate-fade-in-up">
        Get in Touch
      </h2>
      <p className="text-lg opacity-90 mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        Reach out to us for any queries or project discussions. Our team is always ready to assist you!
      </p>
      <div className="flex items-center space-x-4 mt-8">
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-blue-700 shadow-lg animate-pulse">
          <Phone className="w-8 h-8 text-white" />
        </span>
        <div>
          <div className="text-lg font-semibold text-blue-200 tracking-wider animate-bounce-slow">
            Call Us Anytime
          </div>
          <a
            href="tel:+919922757555"
            className="text-3xl md:text-4xl font-bold text-white hover:text-blue-300 transition-colors duration-200 animate-glow"
            style={{ textShadow: '0 0 10px #3b82f6, 0 0 20px #2563eb' }}
          >
            +91 99227 57555 |  +91 9284597134
          </a>
        </div>
      </div>
      <div className="mt-8 space-y-2">
        <div className="flex items-center">
          <Building2 className="w-5 h-5 mr-3 text-blue-300" />
          <span>Shop No 3/4, Ground Floor, Tirumala Park, Sahyadri Nagar, Sangli , Pin 416 416. Maharashtra, India </span>
        </div>
        <div className="flex items-center">
          <Mail className="w-5 h-5 mr-3 text-blue-300" />
          <span>info@atozeng.in</span>
        </div>
      </div>
    </div>
    {/* Contact Form */}
    <div
      className="flex-1 bg-white/90 rounded-2xl shadow-2xl p-8 md:p-12 backdrop-blur-md animate-fade-in-up"
      data-aos="fade-left"
      style={{ minWidth: 340, maxWidth: 480 }}
    >
      <h3 className="text-2xl font-bold text-blue-900 mb-6">Send Us a Message</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Your name"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="your.email@example.com"
            required
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Your phone number"
            required
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="How can we help you?"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center shadow-lg"
        >
          Send Message
          <Send className="ml-2 w-4 h-4" />
        </button>
      </form>
    </div>
  </div>
  {/* Animations */}
  <style>
    {`
      @keyframes glow {
        0%, 100% { text-shadow: 0 0 10px #3b82f6, 0 0 20px #2563eb; }
        50% { text-shadow: 0 0 20px #60a5fa, 0 0 40px #2563eb; }
      }
      .animate-glow {
        animation: glow 2s infinite alternate;
      }
      @keyframes bounce-slow {
        0%, 100% { transform: translateY(0);}
        50% { transform: translateY(-8px);}
      }
      .animate-bounce-slow {
        animation: bounce-slow 2s infinite;
      }
      @keyframes fade-in-up {
        0% { opacity: 0; transform: translateY(30px);}
        100% { opacity: 1; transform: translateY(0);}
      }
      .animate-fade-in-up {
        animation: fade-in-up 1s cubic-bezier(0.4,0,0.2,1) both;
      }
    `}
  </style>
</section>
    </div>
  );
}

export default Home;