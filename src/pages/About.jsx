import { Users, Target, Award, Wrench } from 'lucide-react';

function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gray-900">
        <div className="absolute inset-0">
          <img
            src="../../images/bg_aboutus.png"
            alt="About Us Hero"
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About Us</h1>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Journey</h2>
              <p className="text-gray-600 mb-4">
                Founded with a vision to provide comprehensive engineering solutions, A TO Z Engineers & Erectors has grown to become a leading name in industrial services. Our commitment to excellence and customer satisfaction has earned us the trust of numerous prestigious clients across various industries.
              </p>
              <p className="text-gray-600">
                We specialize in erection, commissioning, and maintenance services for industrial projects, with particular expertise in the sugar industry, power plants, and manufacturing facilities.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/1216544/pexels-photo-1216544.jpeg"
                alt="Company History 1"
                className="rounded-lg shadow-md"
              />
              <img
                src="https://images.pexels.com/photos/1216545/pexels-photo-1216545.jpeg"
                alt="Company History 2"
                className="rounded-lg shadow-md mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Journey: Company Timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 justify-items-center">
            {/* Timeline Item 1 */}
            <div className="flex flex-col items-center">
              <div className="bg-blue-600 rounded-full p-4 mb-4 shadow-lg">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-center mb-2">2008</h3>
              <p className="text-gray-600 text-center text-sm">
                Company Founded<br />
                Established with a vision to provide comprehensive engineering solutions for industrial projects.
              </p>
            </div>
            {/* Timeline Item 2 */}
            <div className="flex flex-col items-center">
              <div className="bg-blue-600 rounded-full p-4 mb-4 shadow-lg">
                <Wrench className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-center mb-2">2012</h3>
              <p className="text-gray-600 text-center text-sm">
                Expansion into Power Plants<br />
                Expanded services to include erection and commissioning for power plant projects.
              </p>
            </div>
            {/* Timeline Item 3 */}
            <div className="flex flex-col items-center">
              <div className="bg-blue-600 rounded-full p-4 mb-4 shadow-lg">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-center mb-2">2016</h3>
              <p className="text-gray-600 text-center text-sm">
                100+ Employees<br />
                Achieved a workforce of over 100 skilled professionals, strengthening our ability to deliver large-scale projects.
              </p>
            </div>
            {/* Timeline Item 4 */}
            <div className="flex flex-col items-center">
              <div className="bg-blue-600 rounded-full p-4 mb-4 shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-center mb-2">2020</h3>
              <p className="text-gray-600 text-center text-sm">
                National Recognition<br />
                Recognized as a trusted partner by leading organizations across India.
              </p>
            </div>
            {/* Timeline Item 5 */}
            <div className="flex flex-col items-center">
              <div className="bg-blue-600 rounded-full p-4 mb-4 shadow-lg">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-center mb-2">2024</h3>
              <p className="text-gray-600 text-center text-sm">
                Continuing Growth<br />
                Expanding services, adopting new technologies, and delivering value to clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* List of Employees */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">List of Employees</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-xl shadow-lg border border-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-4 bg-blue bg-blue-600 text-white text-lg font-semibold rounded-tl-xl">Category</th>
                  <th className="px-6 py-4 bg-blue bg-blue-600 text-white text-lg font-semibold rounded-tr-xl">No. of Staff</th>
                </tr>
              </thead>
              <tbody>
                {/* Supervisory Staffs */}
                <tr>
                  <td colSpan={2} className="px-6 py-3 bg-blue-100 text-blue-800 font-bold text-base">SUPERVISORY STAFFS</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Project Managers</td>
                  <td className="px-6 py-3 text-center">12 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Site In charges</td>
                  <td className="px-6 py-3 text-center">16 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Mechanical Engineers</td>
                  <td className="px-6 py-3 text-center">09 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Welding Engineers</td>
                  <td className="px-6 py-3 text-center">10 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Foreman</td>
                  <td className="px-6 py-3 text-center">20 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Electrical Engineers</td>
                  <td className="px-6 py-3 text-center">04 Nos</td>
                </tr>
                {/* Administrative Staffs */}
                <tr>
                  <td colSpan={2} className="px-6 py-3 bg-blue-100 text-blue-800 font-bold text-base">ADMINISTRATIVE STAFFS</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Accounts</td>
                  <td className="px-6 py-3 text-center">08 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Administration</td>
                  <td className="px-6 py-3 text-center">25 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Stores</td>
                  <td className="px-6 py-3 text-center">22 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Millwright Fitters</td>
                  <td className="px-6 py-3 text-center">08 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Fabricators</td>
                  <td className="px-6 py-3 text-center">26 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">A Grade Fitters</td>
                  <td className="px-6 py-3 text-center">32 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">B Grade Fitters</td>
                  <td className="px-6 py-3 text-center">96 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">IBR Welders</td>
                  <td className="px-6 py-3 text-center">16 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Non IBR Welders</td>
                  <td className="px-6 py-3 text-center">29 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Welders 2G, 3G &amp; 4G</td>
                  <td className="px-6 py-3 text-center">62 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Grinder man</td>
                  <td className="px-6 py-3 text-center">23 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Gas Cutter</td>
                  <td className="px-6 py-3 text-center">35 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Riggers</td>
                  <td className="px-6 py-3 text-center">225 Nos</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-6 py-3">Unskilled Workers</td>
                  <td className="px-6 py-3 text-center">325 Nos</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values, What Sets Us Apart - Two Column Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
          {/* Left Side: Content */}
          <div className="md:w-3/5 w-full space-y-12">
            {/* Heading 1 */}
            <div>
              <div className="flex items-center mb-4">
                <Target className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold">Our Mission</h2>
              </div>
              <p className="text-gray-700 mb-2">
                To deliver exceptional engineering solutions that drive industrial progress while maintaining the highest standards of quality and safety.
              </p>
              <p className="text-gray-700 mb-2">
                We are committed to providing innovative, reliable, and cost-effective services to our clients, ensuring their projects are completed on time and within budget.
              </p>
              <p className="text-gray-700 mb-2">
                Our mission is to foster long-term partnerships by exceeding client expectations and continuously improving our processes.
              </p>
              <p className="text-gray-700 mb-2">
                We strive to create a safe and empowering work environment for our employees, encouraging growth and professional development.
              </p>
              <p className="text-gray-700">
                Sustainability and social responsibility are at the core of our mission, guiding every decision we make.
              </p>
            </div>
            {/* Heading 2 */}
            <div>
              <div className="flex items-center mb-4">
                <Users className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold">Our Vision</h2>
              </div>
              <p className="text-gray-700 mb-2">
                To be the most trusted partner in industrial engineering, known for innovation, reliability, and excellence in service delivery.
              </p>
              <p className="text-gray-700 mb-2">
                We envision a future where our expertise sets industry benchmarks and inspires others to pursue excellence.
              </p>
              <p className="text-gray-700 mb-2">
                Our vision is to expand our reach across new sectors and geographies, delivering value to clients worldwide.
              </p>
              <p className="text-gray-700 mb-2">
                We aim to lead the way in adopting new technologies and sustainable practices in engineering.
              </p>
              <p className="text-gray-700">
                By nurturing talent and fostering a culture of innovation, we aspire to shape the future of industrial engineering.
              </p>
            </div>
            {/* Heading 3 */}
            <div>
              <div className="flex items-center mb-4">
                <Award className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold">Our Values</h2>
              </div>
              <p className="text-gray-700 mb-2">
                Excellence, Integrity, Safety, Innovation, and Customer Focus guide every aspect of our operations.
              </p>
              <p className="text-gray-700 mb-2">
                We believe in honest communication, ethical business practices, and transparency with all stakeholders.
              </p>
              <p className="text-gray-700 mb-2">
                Safety is non-negotiable; we prioritize the well-being of our team and everyone involved in our projects.
              </p>
              <p className="text-gray-700 mb-2">
                We encourage creativity and embrace change to stay ahead in a dynamic industry.
              </p>
              <p className="text-gray-700">
                Our clients’ needs are at the center of everything we do, driving us to deliver outstanding results.
              </p>
            </div>
            {/* Heading 4 */}
            <div>
              <div className="flex items-center mb-4">
                <Wrench className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold">What Sets Us Apart</h2>
              </div>
              <p className="text-gray-700 mb-2">
                Decades of experience and a highly skilled team enable us to tackle complex engineering challenges with confidence.
              </p>
              <p className="text-gray-700 mb-2">
                We leverage advanced tools and technology to deliver precision and efficiency in every project.
              </p>
              <p className="text-gray-700 mb-2">
                Our proactive approach to problem-solving ensures smooth project execution and client satisfaction.
              </p>
              <p className="text-gray-700 mb-2">
                We are committed to continuous improvement, learning from every project to enhance our capabilities.
              </p>
              <p className="text-gray-700">
                Our reputation for reliability and integrity has made us a preferred partner for leading organizations.
              </p>
            </div>
          </div>
          {/* Right Side: Image */}
          <div className="md:w-2/5 w-full flex flex-col justify-center items-center">
            <img
              src="../../images/about2.jpeg"
              alt="About Us Portrait"
              className="rounded-xl shadow-2xl mb-4 w-full max-w-lg object-cover"
            />
            <img
              src="../../images/aboutus.png"
              alt="About Us Portrait"
              className="rounded-xl shadow-2xl w-full max-w-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Tools & Tackles Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Tools &amp; Tackles</h2>
          <div className="max-w-3xl mx-auto mb-10 text-gray-700 text-lg leading-relaxed">
            
            <p className="mb-4">
              We have sufficient hand tools, lifting tools &amp; accessories for the mobilization of 4 to 5 sites.
            </p>
            <p className="mb-4">
              Throughout our onshore operations, we have adeptly executed a range of specialized activities, encompassing the fabrication and erection of heavy structures, piping, tanks, and vessels, as well as the installation of heavy equipment, extensive piping, plant shutdowns, commissioning, and maintenance.
            </p>
            <p className="mb-4">
              Our esteemed team, which is comprised of managers, engineers, supervisors, administrative personnel, and technicians, has consistently demonstrated unwavering dedication, contributing significantly to the successful delivery of diverse projects and thereby fuelling the company's substantial growth.
            </p>
            <p>
              Our management personnel and technicians remain steadfastly committed to upholding standards of quality, safety, productivity, and the punctual completion of all ongoing projects.
            </p>
          </div>
          <h3 className="text-2xl font-semibold mb-6 text-blue-700 text-center">Tools and Tackles List</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-gray-50 rounded-xl shadow-lg border border-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-4 bg-blue-600 text-white text-lg font-semibold rounded-tl-xl">Tool / Equipment</th>
                  <th className="px-6 py-4 bg-blue-600 text-white text-lg font-semibold rounded-tr-xl">Quantity</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Wrench className="w-5 h-5 text-blue-500" /> Welding Machines</td>
                  <td className="px-6 py-3 text-center">350 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Award className="w-5 h-5 text-blue-500" /> Grinding Machines</td>
                  <td className="px-6 py-3 text-center">150 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Users className="w-5 h-5 text-blue-500" /> Gas Cutting Set</td>
                  <td className="px-6 py-3 text-center">300 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Target className="w-5 h-5 text-blue-500" /> Magnetic Drilling M/c</td>
                  <td className="px-6 py-3 text-center">15 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Wrench className="w-5 h-5 text-blue-500" /> Stand Drilling M/c</td>
                  <td className="px-6 py-3 text-center">06 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Award className="w-5 h-5 text-blue-500" /> Electrical Winch (Various cpty)</td>
                  <td className="px-6 py-3 text-center">09 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Users className="w-5 h-5 text-blue-500" /> Argon Sets</td>
                  <td className="px-6 py-3 text-center">50 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Target className="w-5 h-5 text-blue-500" /> Chain Pulley Blocks (Various Tons)</td>
                  <td className="px-6 py-3 text-center">105 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Wrench className="w-5 h-5 text-blue-500" /> D.G Sets (Of Various Capacity)</td>
                  <td className="px-6 py-3 text-center">05 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Award className="w-5 h-5 text-blue-500" /> Pipe Bending M/c</td>
                  <td className="px-6 py-3 text-center">04 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Users className="w-5 h-5 text-blue-500" /> Mother Oven</td>
                  <td className="px-6 py-3 text-center">25 Nos</td>
                </tr>
                <tr className="hover:bg-blue-100">
                  <td className="px-6 py-3 flex items-center gap-2"><Target className="w-5 h-5 text-blue-500" /> Plasma Cutting M/c</td>
                  <td className="px-6 py-3 text-center">10 Nos</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Company Information</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg">
              <Award className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="font-semibold mb-2">Year Established</h3>
              <p className="text-gray-600">2011</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg">
              <Wrench className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="font-semibold mb-2">Annual Turnover</h3>
              <p className="text-gray-600">₹24+ Crore</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg">
              <Target className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="font-semibold mb-2">GSTIN</h3>
              <p className="text-gray-600">27AAUFA7813M1ZS</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg">
              <Users className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="font-semibold mb-2">Employees</h3>
              <p className="text-gray-600">1000+ Skilled Professionals</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;