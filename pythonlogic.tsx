
import React, { useState } from 'react';
import { ProjectInputs } from '../types';
import { Terminal, Copy, Check, FileCode, Download } from 'lucide-react';

interface PythonLogicProps {
  inputs: ProjectInputs;
}

const PythonLogic: React.FC<PythonLogicProps> = ({ inputs }) => {
  const [copied, setCopied] = useState(false);

  const pythonCode = `
import math

class ConstructionPlanner:
    def __init__(self, project_type, area_sqft, budget, deadline_months):
        self.project_type = project_type
        self.area_sqft = area_sqft
        self.budget = budget
        self.deadline_months = deadline_months
        
        self.rates = {
            'Residential': 155.0, 'Commercial': 225.0,
            'Industrial': 185.0, 'Infrastructure': 375.0
        }

    def estimate_costs(self):
        base_rate = self.rates.get(self.project_type, 200.0)
        total_cost = self.area_sqft * base_rate
        breakdown = {
            "Labor": total_cost * 0.35,
            "Materials": total_cost * 0.45,
            "Equipment": total_cost * 0.10,
            "Permits": total_cost * 0.05,
            "Contingency": total_cost * 0.05
        }
        return total_cost, breakdown

    def calculate_materials(self):
        return {
            "Concrete": (self.area_sqft * 0.45, "cubic yards"),
            "Steel": (self.area_sqft * 3.8, "lbs")
        }

# Initializing with user data...
planner = ConstructionPlanner(
    project_type='${inputs.projectType}',
    area_sqft=${inputs.areaSize},
    budget=${inputs.budget},
    deadline_months=${inputs.deadline}
)

total, breakdown = planner.estimate_costs()
print(f"Total Estimation: \${total:,.2f}")
`.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(pythonCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 animate-in slide-in-from-bottom duration-500">
      <div className="flex items-center justify-between px-6 py-4 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center space-x-2 text-slate-300">
          <Terminal className="w-4 h-4 text-teal-400" />
          <span className="text-xs font-mono font-bold tracking-wider uppercase">planning_logic.py</span>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleCopy}
            className="flex items-center space-x-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Snippet'}</span>
          </button>
        </div>
      </div>
      <div className="p-6 overflow-x-auto max-h-[400px] overflow-y-auto custom-scrollbar">
        <pre className="text-sm font-mono text-slate-300 leading-relaxed">
          {pythonCode.split('\n').map((line, i) => (
            <div key={i} className="flex">
              <span className="inline-block w-8 text-slate-600 select-none text-right mr-4">{i + 1}</span>
              <code className={line.startsWith('#') ? 'text-slate-500 italic' : line.includes('def') || line.includes('class') ? 'text-indigo-400 font-bold' : line.includes('return') || line.includes('import') ? 'text-teal-400' : 'text-slate-300'}>
                {line}
              </code>
            </div>
          ))}
        </pre>
      </div>
      <div className="bg-teal-900/20 px-6 py-3 border-t border-teal-900/40 flex items-center justify-between">
        <span className="text-[10px] text-teal-400 uppercase font-bold tracking-widest flex items-center">
          <FileCode className="w-3 h-3 mr-1" /> Core Engine File Included
        </span>
        <button className="text-[10px] text-teal-500 font-bold hover:text-teal-400 flex items-center transition-colors">
          <Download className="w-3 h-3 mr-1" /> DOWNLOAD FULL SCRIPT (.PY)
        </button>
      </div>
    </div>
  );
};

export default PythonLogic;
