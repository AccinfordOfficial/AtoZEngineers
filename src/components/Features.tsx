import { Database, Shield, LineChart, Zap, PenTool, Users } from 'lucide-react';

const featuresData = [
  {
    icon: <Zap className="w-10 h-10 text-amber-500" />,
    title: 'Lightning Fast',
    description: 'Optimized for speed with next-gen infrastructure that delivers unparalleled performance.',
  },
  {
    icon: <PenTool className="w-10 h-10 text-emerald-500" />,
    title: 'Beautiful Design',
    description: 'Professionally designed templates and components to make your product stand out.',
  },
  {
    icon: <Shield className="w-10 h-10 text-blue-500" />,
    title: 'Enterprise Security',
    description: 'Bank-level security with end-to-end encryption and advanced threat protection.',
  },
  {
    icon: <Database className="w-10 h-10 text-indigo-500" />,
    title: 'Powerful Analytics',
    description: 'Gain insights with comprehensive analytics and detailed reporting tools.',
  },
  {
    icon: <LineChart className="w-10 h-10 text-purple-500" />,
    title: 'Growth Tools',
    description: 'Built-in tools to help you scale your business and reach new markets efficiently.',
  },
  {
    icon: <Users className="w-10 h-10 text-pink-500" />,
    title: 'Team Collaboration',
    description: 'Seamless collaboration features to keep your entire team on the same page.',
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 px-4 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Everything you need to succeed
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our platform provides all the tools you need to build, launch, and grow your digital presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="mb-5 inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 dark:bg-gray-700/50">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;