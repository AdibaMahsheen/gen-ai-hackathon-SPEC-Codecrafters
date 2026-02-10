
import React, { useState } from 'react';
import { ConstructionPlan, ProjectInputs } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Info, CheckCircle, Package, CalendarDays, Wallet, Code } from 'lucide-react';
import RiskAlerts from './RiskAlerts';
import PythonLogic from './PythonLogic';

interface DashboardProps {
  data: ConstructionPlan;
  inputs: ProjectInputs;
}

const COLORS = ['#0d9488', '#0284c7', '#4f46e5', '#9333ea', '#e11d48'];

const Dashboard: React.FC<DashboardProps> = ({ data, inputs }) => {
  const [showLogic, setShowLogic] = useState(false);
  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Project Analysis Dashboard</h2>
          <p className="text-slate-500">Intelligent forecast for your {inputs.projectType} build in {inputs.location}.</p>
        </div>
        <button 
          onClick={() => setShowLogic(!showLogic)}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg ${
            showLogic 
              ? 'bg-slate-900 text-white' 
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Code className="w-5 h-5" />
          <span>{showLogic ? 'Hide Technical Logic' : 'View Python Logic'}</span>
        </button>
      </div>

      {showLogic && (
        <div className="mb-12">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-slate-900">Expert Calculation Engine</h3>
            <p className="text-sm text-slate-500">Below is the Python code representation of the AI's core estimation logic for this project.</p>
          </div>
          <PythonLogic inputs={inputs} />
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-teal-50 text-teal-600 rounded-lg"><Wallet className="w-5 h-5" /></div>
            <h4 className="text-slate-500 font-medium text-sm">Est. Total Cost</h4>
          </div>
          <div className="text-2xl font-bold text-slate-900">{formatCurrency(data.estimatedTotalCost)}</div>
          <div className={`text-xs mt-2 ${data.estimatedTotalCost > inputs.budget ? 'text-rose-600' : 'text-emerald-600'}`}>
            {data.estimatedTotalCost > inputs.budget ? `Over budget by ${formatCurrency(data.estimatedTotalCost - inputs.budget)}` : 'Within budget range'}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><CalendarDays className="w-5 h-5" /></div>
            <h4 className="text-slate-500 font-medium text-sm">Timeline Phase</h4>
          </div>
          <div className="text-2xl font-bold text-slate-900">{data.timelinePhases.length} Major Phases</div>
          <div className="text-xs text-slate-500 mt-2">Total Est: {data.timelinePhases.reduce((acc, curr) => acc + curr.duration, 0)} weeks</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Package className="w-5 h-5" /></div>
            <h4 className="text-slate-500 font-medium text-sm">Material Sets</h4>
          </div>
          <div className="text-2xl font-bold text-slate-900">{data.materials.length} Bulk items</div>
          <div className="text-xs text-slate-500 mt-2">Inventory optimization active</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Info className="w-5 h-5" /></div>
            <h4 className="text-slate-500 font-medium text-sm">Efficiency Score</h4>
          </div>
          <div className="text-2xl font-bold text-slate-900">{data.efficiencyScore}%</div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-2">
            <div className="bg-amber-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${data.efficiencyScore}%` }}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cost Analysis */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
            Cost Allocation Analysis
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.costBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="amount"
                  nameKey="category"
                >
                  {data.costBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-4">
             {data.costBreakdown.map((item, idx) => (
               <div key={idx} className="flex justify-between items-center text-sm">
                 <span className="text-slate-600 font-medium flex items-center">
                   <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                   {item.category}
                 </span>
                 <span className="text-slate-900 font-bold">{formatCurrency(item.amount)} ({item.percentage}%)</span>
               </div>
             ))}
          </div>
        </div>

        {/* Timeline Chart */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Phase Timeline (Weeks)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.timelinePhases} layout="vertical">
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} fontSize={12} />
                <Tooltip cursor={{fill: '#f1f5f9'}} />
                <Bar dataKey="duration" fill="#0d9488" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl mt-4">
            <p className="text-xs text-slate-600 flex items-start">
              <Info className="w-4 h-4 mr-2 text-blue-500 shrink-0" />
              Timeline reflects standard industrial speeds. Adjust for local weather and permits.
            </p>
          </div>
        </div>
      </div>

      {/* Materials and Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Critical Material Inventory</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.materials.map((m, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-3 shadow-sm border border-slate-200">
                         <Package className="w-5 h-5 text-slate-400" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{m.item}</div>
                        <div className="text-xs text-slate-500">Primary Material</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-teal-600">{m.quantity}</div>
                      <div className="text-xs text-slate-500 uppercase">{m.unit}</div>
                    </div>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-teal-900 p-8 rounded-3xl text-white shadow-xl">
              <div className="flex items-center mb-4">
                <CheckCircle className="w-6 h-6 mr-3 text-teal-400" />
                <h3 className="text-xl font-bold">Plan Summary</h3>
              </div>
              <p className="text-teal-100 leading-relaxed text-lg">
                {data.summary}
              </p>
           </div>
        </div>

        <div>
           <RiskAlerts risks={data.risks} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
