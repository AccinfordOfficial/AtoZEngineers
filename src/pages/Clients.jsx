import React from 'react';

const clients = [
  {
    name: 'M/S SS Engineers Pune',
    image: '../../images/SSENGINNEERS/SS2.jpg',
    category: 'Engineering & Sugar Plant Solutions',
  },
  {
    name: 'M/S Meru Industries Pune',
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg',
    category: 'Industrial Equipment & Services',
  },
  {
    name: 'M/S Sitson India Pvt Ltd Thane',
    image: 'https://images.pexels.com/photos/3182774/pexels-photo-3182774.jpeg',
    category: 'Boiler & Power Plant Engineering',
  },
  {
    name: 'M/S Saisida Sugar Equipment & Engineering Co. Pvt Ltd',
    image: 'https://images.pexels.com/photos/3182775/pexels-photo-3182775.jpeg',
    category: 'Sugar Equipment Manufacturing',
  },
  {
    name: 'M/s Privilege Biksons Boilers Pvt Ltd',
    image: 'https://images.pexels.com/photos/256369/pexels-photo-256369.jpeg',
    category: 'Boiler Manufacturing',
  },
  {
    name: 'M/s Terravista Solutions P.Ltd',
    image: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg',
    category: 'Industrial Solutions',
  },
  {
    name: 'M/S Cipla Ltd Patalganga , Rasayan',
    image: 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg',
    category: 'Pharmaceuticals',
  },
  {
    name: 'M/s Regreen-Excel EPC India Limited',
    image: 'https://images.pexels.com/photos/256401/pexels-photo-256401.jpeg',
    category: 'EPC & Industrial Projects',
  },
  {
    name: 'M/s Hedro Lab , Nakapally, AP',
    image: 'https://images.pexels.com/photos/256410/pexels-photo-256410.jpeg',
    category: 'Chemical & Pharma',
  },
];

function Clients() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gray-900">
        <div className="absolute inset-0">
          <img
            src="../../images/awards/3-1.jpg"
            alt="Clients Hero"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Esteemed Clients</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            We are honored to collaborate with leading organizations across the engineering, sugar, power, and pharmaceutical sectors.
          </p>
        </div>
      </section>

      {/* Trending Client Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Trusted by Industry Leaders</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {clients.map((client, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="w-full h-56 overflow-hidden">
                  <img
                    src={client.image}
                    alt={client.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{client.name}</h3>
                  <p className="text-blue-700 font-medium">{client.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Clients;