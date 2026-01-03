import { ArrowRight } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
      <div className="container mx-auto max-w-6xl relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute -right-32 top-0 w-64 h-64 rounded-full bg-blue-400/20 blur-3xl"></div>
        <div className="absolute -left-32 -bottom-32 w-64 h-64 rounded-full bg-indigo-400/20 blur-3xl"></div>
        
        <div className="relative text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to take your business to the next level?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have transformed their digital presence with Nova.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg transition-all transform hover:-translate-y-0.5 hover:shadow-lg inline-flex items-center justify-center font-medium"
            >
              Get Started Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="bg-transparent border border-white/30 hover:bg-white/10 px-8 py-3 rounded-lg transition-all inline-flex items-center justify-center font-medium"
            >
              View Pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;