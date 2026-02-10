
import React, { useState } from 'react';
import { ProjectInputs, ProjectType } from '../types';
import { Calculator, MapPin, Ruler, DollarSign, Calendar } from 'lucide-react';

interface PlanningFormProps {
  onSubmit: (inputs: ProjectInputs) => void;
}

const PlanningForm: React.FC<PlanningFormProps> = ({ onSubmit }) => {
  const [inputs, setInputs] = useState<ProjectInputs>({
    projectType: 'Residential',
    areaSize: 2000,
    budget: 250000,
    deadline: 12,
    location: 'New York, USA'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(inputs);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
      <div className="bg-teal-600 px-8 py-6 text-white">
        <h2 className="text-2xl font-bold">Project Configuration</h2>
        <p className="text-teal-100 text-sm opacity-90">Enter your project specifics for AI-powered forecasting.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Project Type */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center">
              <Calculator className="w-4 h-4 mr-2 text-teal-600" /> Project Type
            </label>
            <select 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none"
              value={inputs.projectType}
              onChange={(e) => setInputs({...inputs, projectType: e.target.value as ProjectType})}
            >
              <option value="Residential">Residential (Home, Villa)</option>
              <option value="Commercial">Commercial (Office, Mall)</option>
              <option value="Industrial">Industrial (Factory, Warehouse)</option>
              <option value="Infrastructure">Infrastructure (Road, Bridge)</option>
            </select>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-teal-600" /> Location
            </label>
            <input 
              type="text"
              placeholder="e.g. San Francisco, CA"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none"
              value={inputs.location}
              onChange={(e) => setInputs({...inputs, location: e.target.value})}
              required
            />
          </div>

          {/* Area Size */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center">
              <Ruler className="w-4 h-4 mr-2 text-teal-600" /> Area Size (Sq Ft)
            </label>
            <input 
              type="number"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none"
              value={inputs.areaSize}
              onChange={(e) => setInputs({...inputs, areaSize: Number(e.target.value)})}
              required
            />
          </div>

          {/* Budget */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center">
              <DollarSign className="w-4 h-4 mr-2 text-teal-600" /> Target Budget ($)
            </label>
            <input 
              type="number"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all outline-none"
              value={inputs.budget}
              onChange={(e) => setInputs({...inputs, budget: Number(e.target.value)})}
              required
            />
          </div>

          {/* Deadline */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-teal-600" /> Target Deadline (Months)
            </label>
            <div className="flex items-center space-x-4">
               <input 
                type="range"
                min="1"
                max="60"
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                value={inputs.deadline}
                onChange={(e) => setInputs({...inputs, deadline: Number(e.target.value)})}
              />
              <span className="text-lg font-bold text-teal-700 w-12">{inputs.deadline}m</span>
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-teal-600 text-white rounded-xl font-bold text-lg hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20 active:scale-95 flex items-center justify-center space-x-2"
        >
          <span>Generate Predictive Plan</span>
        </button>
      </form>
    </div>
  );
};

export default PlanningForm;
