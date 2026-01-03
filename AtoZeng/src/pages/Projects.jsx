import { useState } from 'react';
import { Building2, ClipboardCheck, Loader2 } from 'lucide-react';

const completedProjects = [
  {
    title: 'M/s Jay Mahesh Sugar Industries Ltd',
    location: 'Pawarwadi, Tq- Majalgaon, Dist Beed, Maharashtra',
    scope: 'Erection & commissioning of 1 No Multi Fuel 135 TPH Boiler including 100 KLPD Distillery Fabrication & Erection.',
    supplier: 'FC KCP Ltd, Chennai',
  },
  {
    title: 'M/s Gangamai Industries and Construction',
    location: 'Babulgaon, Tal – Sevgaon, Dist Nagar, Maharashtra',
    scope: 'Erection and Commissioning of 140 TPH Boiler with accessories',
    supplier: 'MERU Industries Pune',
  },
  {
    title: 'M/s Indian Sugar Manufacturing LTD',
    location: 'Khewad, Madaha, Solapur',
    scope: 'Erection and Commissioning of 5000 TCD Sugar Plant including Diffuser with 150TPH Boiler and 28 MW Turbine with accessories',
    supplier: 'Works through S.S Engineers Pune',
  },
  {
    title: 'The Honour Lab Pvt Ltd',
    location: 'Unit 3A&3B, Plot No.D-10&A-88 MIDC, Kurkumbh, Tal Daund, Dist-Pune',
    scope: 'Works of Chemical Plant [SS Piping]',
    supplier: '',
  },
  {
    title: 'Hetero Labs',
    location: 'Nakapally, Vishakapattanam, Andhra Pradesh',
    scope: 'Works of Chemical Plant [SS Piping]',
    supplier: '',
  },
  {
    title: 'M/s Cipla Ltd',
    location: 'Patalganga, Plot No. A-2',
    scope: 'Mechanical piping & equipment installation work for API-IV expansion',
    supplier: '',
  },
  {
    title: 'M/s Vitthal Refined Sugars, Ltd',
    location: 'At post Pande, tal- Karmala, Dist Solapur, Maharashtra',
    scope: 'Fabrication and Erection of 150 TPH Boiler with 5000 TCD Cty Diffuser with de-watering mill and all carriers',
    supplier: 'Works through SS Engineers Pune',
  },
  {
    title: 'Shree Bhausaheb Thorat SSK LTD.',
    location: 'Amrutnagar, Sangamneer, Ahamednagar, Maharashtra',
    scope: 'Fabrication Erection and Commission of Sugar plant with 7500 TCD and 160TPH Boiler and 30 MW Turbine and accessories With 30 MW co-gen',
    supplier: 'Works through MERU',
  },
  {
    title: 'Ms/ Mylar Lihgeshwar Sugars Pvt Ltd.',
    location: 'Berabi Cross, Herehedalgi, Hospet Road, Bellary Dist, Karnataka',
    scope: 'Fabrication and Erection of 120 TPH Boiler with 4000 TCD Cpty Mill House carries, 18 MW Turbine',
    supplier: 'Works through SS Engineers Pune',
  },
  {
    title: 'M/s Jarendeshwar Sugar Mills Pvt Ltd.',
    location: 'Chimangaon, Koregaon, Satara, Maharashtra',
    scope: 'Erection and commissioning of 7500 TCD 160 TPH and 32 MW Boiler with 14 & 18 MW two Turbines',
    supplier: 'Work through MERU Engineers Pune',
  },
  {
    title: 'Shree Kurmdas Industries',
    location: 'Plot No A-84, MIDC, Tembhurni, Tal Madha, Dist Solapur',
    scope: 'Workshop Fabrication works',
    supplier: '',
  },
  {
    title: 'Shiur Sakhar Karkhana Pvt Ltd',
    location: 'Wakodi, Tal- Kalmanuri, Dist-Hingoli, Maharashtra',
    scope: 'Erection & Commissioning of 45 TPH Boiler & 3 MW Turbine',
    supplier: 'Works through Meru Industries Pune',
  },
  {
    title: 'M/s Shree Chalthan Vibhag Khand Udyog Sahakari Mandali LTD',
    location: 'Chaltan, Tal Palsana, Dist Surat, Gujarat',
    scope: 'Erection and commissioning of 100 TPH-TG Boiler with ESP and 10 MW Back Pressure Turbine with accessories (THERMAX MAKE)',
    supplier: 'Works through Privilege Biksons Boilers Pvt Ltd.',
  },
  {
    title: 'M/s Prabhulingeswar Sugars & Chem .Ltd.',
    location: 'Siddapur 587301, Tal jamkhandi, Dist Bagalkot, Karnataka State',
    scope: '',
    supplier: 'Works Through Privilege Biksons Boilers Pvt Ltd.',
  },
  {
    title: 'M/S PRASAD SUGAR AND ALLIED AGRO PRODUTS LTD',
    location: 'Post Vambori, Tal. Rahuri, Dist Ahmednagar',
    scope: 'Erection and Commissioning of Spent Wash Boiler (THERMAX MAKE)',
    supplier: 'Works through Privilege Biksons Boilers Pvt Ltd.',
  },
  {
    title: 'M/s Bhima Shankar SSK Ltd',
    location: 'Ambegaon, Maharashtra',
    scope: 'Erection and Commissioning of Mill House Equipment’s',
    supplier: 'Works Through Meru industries.',
  },
  {
    title: 'M/S Vitthal Rao Shinde SSKL (Unit -1 & 2)',
    location: 'Gangamai nagar, Solapur, MH',
    scope: 'Fabrication and Erection of Molasses Storage Tank in Unit 1 and Unit 2',
    supplier: 'Works through Factory.',
  },
  {
    title: 'M/s Jarendeshwar Sugar Mills Pvt Ltd.',
    location: 'Chimangaon, Koregaon, Satara, Maharashtra',
    scope: 'Erection and commissioning of 100 TPH Boiler, 18 MW TG Set, Mill and Boiling House modification',
    supplier: 'Work through MERU Engineers Pune.',
  },
  {
    title: 'Shree Padmasree Dr D.Y Patil SSL Ltd.',
    location: 'Gaganbawda, Dist, Kolhapur, MH',
    scope: 'Erection and Commissioning of Spent Wash Boiler (THERMAX MAKE)',
    supplier: 'Works through Privilege Biksons Boilers Pvt Ltd.',
  },
  {
    title: 'M/s Karmayogi Ankushrao Tope Samarth SSKLTD Unit 1',
    location: 'Samarth, Post Ankushnagar-4311212, Tal Ambad, Dist Jalna, MH',
    scope: 'Erection and Commissioning of 22 TPH Coal cum Spent Wash Fired Boiler (THERMAX MAKE)',
    supplier: 'Works through M/s Privilege Biksons Boilers Pvt Ltd.',
  },
  {
    title: 'M/s Yedeswari Agro Product LTD',
    location: 'At Anandgaon (Pavansoot Nagar) Post Javalban, Kaoj Beed',
    scope: 'Erection and Commissioning of 70 TPH Boilers (THERMAX MAKE) with ESP',
    supplier: 'Works through M/s Privilege Biksons Boilers Pvt Ltd',
  },
  {
    title: 'SHRI HALASIDHANATH SSK',
    location: 'NIPANI, KARNATAKA',
    scope: 'Erection, Pre-Commissioning & Commissioning of new Plant Machinery and Equipment for Mill House, Process House and 8000TCD Boiling house.',
    supplier: 'Works through SAISIDHA SUGAR EQUIPMENT & ENGINEERING CO. PVT. LTD.',
  },
  {
    title: 'M/s Gangamai Industries and Construction',
    location: 'Babulgaon, Tal – Sevgaon, Dist Nagar, Maharashtra',
    scope: 'Erection and Up gradation of 140 TPH Boiler to 160 TPH',
    supplier: '',
  },
  {
    title: 'M/s CAPOVITEZ PRIVATE LIMITED.',
    location: 'Tehsil- Baramati, District- Pune, Maharashtra',
    scope: 'Erection and Commissioning of 35 TPH Boilers (THERMAX MAKE) with ESP',
    supplier: 'Works through M/s Privilege Biksons Boilers Pvt Ltd.',
  },
  {
    title: 'Daund Sugar PVT, LTD',
    location: 'Alegoan, Tal- Daund, Maharashtra',
    scope: '1. Erection and commissioning of 160 TPH Cogen Package\n2. Erection and commissioning of 160 TPH Sugar Package',
    supplier: 'Work through MERU Engineers Pune',
  },
  {
    title: 'M/s Jarendeshwar Sugar Mills Pvt Ltd.',
    location: 'Chimangaon, Koregaon, Satara, Maharashtra',
    scope: 'Erection and Commissioning of Mill Tandam and Boiling House Expansion',
    supplier: 'Work through MERU Engineers Pune.',
  },
  {
    title: 'M/S Aayan Multitrade LLP unit no -1',
    location: 'Nandurbar-shahade Road, Site- Samsherpur Tal, MH',
    scope: 'Fabrication and Erection of Molasses Storage Tank',
    supplier: 'Works through Factory.',
  },
  {
    title: 'M/s Someshwar Sahakari Sakhar Karkhana',
    location: 'Someshwarnagar, Tal - Baramati, Dist - Pune, Maharashtra',
    scope: 'Erection and Commissioning of 100 TPH Boilers (THERMAX MAKE) with ESP',
    supplier: 'Works through M/s Privilege Biksons Boilers Pvt Ltd',
  },
  {
    title: 'M/s QUINERGY PROJECTS.',
    location: 'Samudral Teh. Omerga. Maharashtra',
    scope: 'Erection and Commissioning of Mill, Boiling House, Boiler and Turbine',
    supplier: 'Work through MERU Engineers Pune.',
  },
  {
    title: 'M/S Vitthal Rao Shinde SSKL (Unit -1 & 2)',
    location: 'Gangamai nagar, Solapur, MH',
    scope: 'Fabrication and Erection of Molasses Storage Tank in Unit 1 and Unit 2',
    supplier: 'Works through Factory.',
  },
  {
    title: 'M/s KHEDUT SAHAKARI KHAND UDYOG MANDLI LTD',
    location: 'P.O.Sardar Baug,Baben, Bardoli, Gujarat, IND-394602',
    scope: 'Erection and Commissioning of 125 TPH Boiler (THERMAX MAKE) with ESP',
    supplier: 'Works through M/s Privilege Biksons Boilers Pvt Ltd',
  },
  {
    title: 'M/s Satyamaharshi Power Corporation Limited',
    location: 'Vijayawada, Andhra Pradesh',
    scope: 'Dismantling of 33 TPH Boiler and its all accessories',
    supplier: 'Works through M/s Privilege Biksons Boilers Pvt Ltd',
  },
  {
    title: 'M/s Daund Sugar PVT, LTD',
    location: 'Alegoan, Tal- Daund, Maharashtra',
    scope: 'Erection and Commissioning of 7500 TCD C Masscuite Battery Addition.',
    supplier: 'Work through MERU Engineers Pune',
  },
  {
    title: 'M/s SHRI DUTT INDIA PVT LTD',
    location: 'Gat No. 69, Shri Dutt India PVT LTD Sakharwadi Sugar Manufacturing Unit, Sakharwadi, Tal. Phaltan, Satara, Maharashtra, Postal Code: 415522.India.',
    scope: 'Erection and commissioning of 1 x 7.4 Mw Back Pressure Turbine work',
    supplier: 'Work Through M/s Terravista Solutions P.Ltd B-301,G.O Square, Wakad Pune. Maharashtra',
  },
];

const inProgressProjects = [
  {
    title: 'M/s SHRI VIGHNAHAR SAHAKARI SAKHAR KARKHANA LIMITED',
    location: 'Nivruttinagar (Dhalewadi), Post: Shiroli (Bk) Tal.: Junnar, Dist.: Pune, Maharashtra State –410511',
    scope: 'Erection & Commissioning of 7500 TCD Milling Plant and Boiling House Expansion work',
    supplier: 'Work through MERU Engineers Pune',
  },
  {
    title: 'M/s SHRI VIGHNAHAR SAHAKARI SAKHAR KARKHANA LIMITED',
    location: 'Shree Vighnahar SSK LTD',
    scope: 'Dismantling of existing Mill House equipment',
    supplier: 'Work through Sri Vighnahar SSK LTD',
  },
  {
    title: 'M/s Jaywant Sugars',
    location: 'Dhawarwadi – District Satara- Tal-Karad',
    scope: 'Erection and Commissioning of 33 TPH Boiler and it’s all accessories',
    supplier: 'Works through M/s Privilege Biksons Boilers Pvt Ltd',
  },
  {
    title: 'M/s VINP Distilleries and Sugar Private Ltd',
    location: 'Konanakere Village Shiggaon, Karnataka',
    scope: 'Erection and Commissioning of 135 TPH Boiler (THERMAX MAKE)',
    supplier: 'Works through M/s Privilege Biksons Boilers Pvt Ltd',
  },
  {
    title: 'M/s RAR Industrial and Logistic Park PVT LTD',
    location: 'Sipcot Industrial Park, Kannudayanpatti Village, Manapparal Taluk, Tiruchirappalli Dist, Tamilnadu. 621306',
    scope: 'Erection and Commissioning of 1 X 50 TPH / 68 KG/CM2 (G) / 485 + 5 DEG C AFBC BOILER. Thermax make (TBWES)',
    supplier: 'Works Through Re-green-Excel EPC India Limited, Pune',
  },
  {
    title: 'M/s Tatsavi and Manikanta Ventures Private Limited',
    location: 'Plot No. A-18, Sipcot Industrial Park Village: Pellakuppam, Taluka: Tindivanam, District: Villupurum, Tamilnadu -604001',
    scope: 'Erection and Commissioning of 1x 27 TPH, 67 Kg/cm2, 495 Deg C, AFBC Boiler with 3.4 MWe Back Pressure Turbine & BOP',
    supplier: 'Work Through M/s Terravista Solutions P.Ltd B-301,G.O Square, Wakad Pune. Maharashtra',
  },
  {
    title: 'M/s Supreme Sugars Pvt Ltd',
    location: 'Pandegaon Tehsil : Athani, Belgavi Dist, Karnataka',
    scope: 'Erection and Commissioning of 80 TPH Boiler (THERMAX MAKE) with supporting Structure, ESP, TG, TG Inlet & Exhaust Line, Integral & Non integral piping with all accessories',
    supplier: 'Works through M/s Privilege Biksons Boilers Pvt Ltd',
  },
  {
    title: 'M/s PADMASHRE DR. VITTHALRAO VIKHE PATIL SSK LTD',
    location: 'Gat No. 196/1, Pravara Nagar Loni, - Rahata, Ahmednagar, MH',
    scope: 'Erection and Commissioning of 3500 TCD Process House and 10000 TCD Mill House equipment’s',
    supplier: 'Works through M/s Meru Industries Pune',
  },
];

function Projects() {
  const [activeTab, setActiveTab] = useState('all');

  const renderProjectCard = (project, idx) => (
    <div
      key={idx}
      className="bg-white rounded-xl shadow-lg p-6 mb-6 border hover:shadow-2xl transition-all"
    >
      <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
        <Building2 className="w-5 h-5 text-blue-600" />
        {project.title}
      </h3>
      <div className="mb-1 text-gray-700 flex items-center gap-2">
        <ClipboardCheck className="w-4 h-4 text-green-600" />
        <span className="font-semibold">Location:</span> {project.location}
      </div>
      {project.scope && (
        <div className="mb-1 text-gray-700">
          <span className="font-semibold">Scope:</span> {project.scope}
        </div>
      )}
      {project.supplier && (
        <div className="mb-1 text-gray-700">
          <span className="font-semibold">Supplier:</span> {project.supplier}
        </div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gray-900">
        <div className="absolute inset-0">
          <img
            src="../../images/bg_projects.png"
            alt="Projects Hero"
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        <div className="relative container">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Projects</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Explore our extensive portfolio of successful projects across various industries, showcasing our expertise and commitment to excellence.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-8 bg-white border-b">
        <div className="container">
          <div className="flex gap-4 justify-center">
            <button
              className={`px-6 py-2 rounded-t-lg font-semibold transition-colors ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-gray-100 text-gray-700 hover:bg-blue-100'
              }`}
              onClick={() => setActiveTab('all')}
            >
              All Projects
            </button>
            <button
              className={`px-6 py-2 rounded-t-lg font-semibold transition-colors ${
                activeTab === 'completed'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-gray-100 text-gray-700 hover:bg-blue-100'
              }`}
              onClick={() => setActiveTab('completed')}
            >
              Completed Projects
            </button>
            <button
              className={`px-6 py-2 rounded-t-lg font-semibold transition-colors ${
                activeTab === 'inprogress'
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-gray-100 text-gray-700 hover:bg-blue-100'
              }`}
              onClick={() => setActiveTab('inprogress')}
            >
              In Progress Projects
            </button>
          </div>
        </div>
      </section>

      {/* Projects Cards */}
      <section className="py-12 bg-gray-50 min-h-[400px]">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {activeTab === 'all' &&
              [
                ...completedProjects.map(project => ({ ...project, status: 'Completed' })),
                ...inProgressProjects.map(project => ({ ...project, status: 'In Progress' })),
              ].map((project, idx) => (
                <div key={idx} className="relative">
                  {renderProjectCard(project, idx)}
                  <span
                    className={`absolute top-4 right-4 px-3 py-1 text-xs rounded-full font-semibold ${
                      project.status === 'Completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              ))}
            {activeTab === 'completed' &&
              completedProjects.map(renderProjectCard)}
            {activeTab === 'inprogress' && (
              inProgressProjects.length > 0 ? (
                inProgressProjects.map(renderProjectCard)
              ) : (
                <div className="col-span-2 flex flex-col items-center justify-center py-16">
                  <Loader2 className="w-10 h-10 text-blue-400 animate-spin mb-4" />
                  <p className="text-lg text-gray-500">No in-progress projects at the moment.</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Projects;