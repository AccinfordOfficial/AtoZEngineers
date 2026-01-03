function Services() {
  const services = [
    {
      image: "https://images.pexels.com/photos/256369/pexels-photo-256369.jpeg",
      title: 'Mechanical Contracting',
      description: 'Comprehensive mechanical contracting services for heavy industries, ensuring quality, safety, and timely execution.',
      features: [
        'Turnkey Mechanical Projects',
        'Heavy Equipment Erection',
        'Structural Fabrication',
        'On-site Supervision'
      ]
    },
    {
      image: "https://images.pexels.com/photos/209251/pexels-photo-209251.jpeg",
      title: 'Sugar Factory Solutions',
      description: 'Specialized services for sugar factories including installation, commissioning, and maintenance of plant and machinery.',
      features: [
        'Sugar Plant Erection',
        'Boiler & Turbine Installation',
        'Diffuser & Mill House Setup',
        'Annual Maintenance Contracts'
      ]
    },
    {
      image: "https://images.pexels.com/photos/257700/pexels-photo-257700.jpeg",
      title: 'Co-Gen & Power Plant Services',
      description: 'Expertise in Co-Gen and power plant erection, commissioning, and upgrades for efficient energy solutions.',
      features: [
        'Co-Gen Plant Installation',
        'Boiler & Turbine Commissioning',
        'Efficiency Optimization',
        'Retrofit & Upgrades'
      ]
    },
    {
      image: "https://images.pexels.com/photos/209251/pexels-photo-209251.jpeg",
      title: 'Piping & Tank Fabrication',
      description: 'Custom fabrication and installation of industrial piping systems and storage tanks for diverse industries.',
      features: [
        'SS/MS Piping',
        'Tank Fabrication',
        'Pipeline Testing',
        'Quality Assurance'
      ]
    },
    {
      image: "https://images.pexels.com/photos/373576/pexels-photo-373576.jpeg",
      title: 'Pharma Infrastructure',
      description: 'Mechanical works for pharmaceutical infrastructure, including cleanroom piping, equipment erection, and plant utilities.',
      features: [
        'Cleanroom Piping',
        'Utility Installation',
        'Equipment Erection',
        'Regulatory Compliance'
      ]
    },
    {
      image: "https://images.pexels.com/photos/236698/pexels-photo-236698.jpeg",
      title: 'Bridges & Heavy Structures',
      description: 'Fabrication and erection of bridges and heavy structures with a focus on safety and engineering excellence.',
      features: [
        'Bridge Erection',
        'Heavy Structure Fabrication',
        'On-site Assembly',
        'Quality Control'
      ]
    },
    {
      image: "https://images.pexels.com/photos/209251/pexels-photo-209251.jpeg",
      title: 'Shutdown & Maintenance',
      description: 'Planned shutdown, preventive maintenance, and emergency repair services to minimize downtime.',
      features: [
        'Shutdown Planning',
        'Preventive Maintenance',
        'Emergency Repairs',
        'Equipment Upgrades'
      ]
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img
            src="../../images/awards/3-1.jpg"
            alt="Services Hero"
            className="w-full h-full object-cover "
          />
        </div>
        <div className="relative container mx-auto px-4 flex flex-col items-left
        ">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg tracking-tight text-left">
            Our Services
          </h1>
          <p className="text-lg md:text-2xl text-blue-100 max-w-2xl text-left mb-6">
            A TO Z Engineers and Erectors are esteemed Mechanical Contractors dedicated to providing top-notch services to Sugar Factories, Pharma Infrastructures, Bridges, Co-Gen, Sugar Refineries, and other heavy industries across India.
          </p>
          <p className="text-base text-blue-200 max-w-xl text-left">
            With a remarkable track record of successfully completed projects in Maharashtra, Gujarat, Andhra, Karnataka, Haryana, and Rajasthan, we have established ourselves as a trusted name in the industry.
          </p>
        </div>
      </section>

      {/* Trending Services Cards */}
      <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-xl border border-blue-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="w-full h-44 md:h-48 lg:h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-col items-center p-8 pb-6">
                  <h2 className="text-xl font-bold text-blue-900 mb-2 text-center group-hover:text-blue-700 transition-colors duration-300">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 text-center mb-4">{service.description}</p>
                </div>
                <div className="bg-gradient-to-r from-blue-100 via-white to-blue-50 px-6 py-5 border-t border-blue-50">
                  <h3 className="text-base font-semibold text-blue-700 mb-2 text-center">Key Features</h3>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center justify-center text-gray-700">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="absolute inset-0 pointer-events-none group-hover:bg-blue-100 group-hover:bg-opacity-10 transition duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;