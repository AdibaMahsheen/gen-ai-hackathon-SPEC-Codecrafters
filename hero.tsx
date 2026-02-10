
import React from 'react';
// Added Activity to the imports
import { Hammer, Clock, ShieldCheck, TrendingDown, LayoutDashboard, BrainCircuit, Activity } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-4 pt-20 pb-24 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full text-teal-700 text-sm font-semibold mb-6">
            <BrainCircuit className="w-4 h-4" />
            <span>AI-Driven Construction Planning</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-8 leading-tight">
            Build <span className="text-teal-600">Smarter</span>, Plan <span className="text-blue-700">Faster</span>, and Save Big.
          </h1>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            The intelligent platform for constructors and engineers to predict costs, timelines, and risks before the first brick is laid.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto px-8 py-4 bg-teal-600 text-white rounded-xl font-bold text-lg hover:bg-teal-700 transition-all shadow-xl shadow-teal-600/30 flex items-center justify-center"
            >
              Start Your Plan
              <Hammer className="ml-2 w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center">
              Watch Demo
              <LayoutDashboard className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-24">
          {[
            { 
              icon: <Clock className="w-8 h-8 text-teal-600" />, 
              title: "Save Time", 
              desc: "Automated logic cuts planning phase by 70%." 
            },
            { 
              icon: <TrendingDown className="w-8 h-8 text-blue-600" />, 
              title: "Reduce Cost", 
              desc: "Identify budget leaks and optimize materials." 
            },
            { 
              icon: <ShieldCheck className="w-8 h-8 text-indigo-600" />, 
              title: "Mitigate Risk", 
              desc: "Predict delays and safety hazards early." 
            },
            { 
              icon: <Activity className="w-8 h-8 text-orange-600" />, 
              title: "Real-time Metrics", 
              desc: "Actionable dashboards for site managers." 
            }
          ].map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
