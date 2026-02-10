
import React from 'react';
import { RiskAlert } from '../types';
// Added CheckCircle to the imports
import { AlertTriangle, ShieldAlert, Zap, CheckCircle } from 'lucide-react';

interface RiskAlertsProps {
  risks: RiskAlert[];
}

const RiskAlerts: React.FC<RiskAlertsProps> = ({ risks }) => {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-full">
      <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
        <ShieldAlert className="w-6 h-6 mr-2 text-rose-600" />
        Risk Intelligence
      </h3>
      
      <div className="space-y-6">
        {risks.map((risk, idx) => (
          <div key={idx} className="relative pl-6 border-l-2 border-slate-100 last:border-0 pb-2">
            <div className={`absolute left-0 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-white top-0 ${
              risk.severity === 'High' ? 'bg-rose-500' : 
              risk.severity === 'Medium' ? 'bg-amber-500' : 'bg-blue-500'
            }`}></div>
            
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{risk.type}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                risk.severity === 'High' ? 'bg-rose-100 text-rose-700' : 
                risk.severity === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {risk.severity} Severity
              </span>
            </div>
            
            <h4 className="font-bold text-slate-900 text-sm mb-2 leading-tight">{risk.message}</h4>
            
            <div className="bg-slate-50 rounded-lg p-3 mt-3 border border-slate-100">
               <div className="flex items-center text-xs font-bold text-slate-700 mb-1">
                 <Zap className="w-3 h-3 mr-1 text-teal-500" /> Mitigation Strategy
               </div>
               <p className="text-xs text-slate-500 leading-relaxed">
                 {risk.mitigation}
               </p>
            </div>
          </div>
        ))}
        
        {risks.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-emerald-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
               <CheckCircle className="w-6 h-6 text-emerald-600" />
            </div>
            <p className="text-slate-500 text-sm">No critical risks identified for current plan parameters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskAlerts;
