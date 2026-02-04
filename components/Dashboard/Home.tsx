
import React from 'react';
import { Search, Filter, Plus, Trash2, Download, Activity } from 'lucide-react';
import StatCard from './StatCard';
import { PROJECTS } from '../../constants';

const HomeDashboard = () => {
  const mockSparkData = [
    { value: 10 }, { value: 15 }, { value: 12 }, { value: 20 }, { value: 18 }, { value: 25 }, { value: 22 }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="col-span-1 lg:col-span-1 bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center">
          <h4 className="text-sm font-bold text-gray-900 mb-4">Business Overview</h4>
          <div className="space-y-3">
            {[
              { label: 'Client Name', value: 'Patrick King' },
              { label: 'Company', value: 'Construction' },
              { label: 'Project Role', value: 'Project Manager' },
              { label: 'Client Name', value: 'Patrick King' },
              { label: 'Business Address', value: 'Tyttenhanger House St. Albans AL4 OPGx' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between text-xs">
                <span className="text-gray-400">{item.label}</span>
                <span className="text-gray-900 font-semibold text-right max-w-[120px]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <StatCard title="Employment Opportunities Created" value="82%" percentage="+15%" chartData={mockSparkData} />
        <StatCard title="Client Satisfaction" value="62.5%" percentage="+11%" chartData={mockSparkData} />
        <StatCard title="Number of New Homes" value="162" percentage="+10%" chartData={mockSparkData} />
        <StatCard title="Zero Carbon Target (GHG)" value="26,031" unit="kWH" chartData={mockSparkData} />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {[
          { label: 'Business Insight', subtitle: 'Dashboard' },
          { label: 'Project Outcomes', subtitle: 'Dashboard' },
          { label: 'Social Value', subtitle: 'Dashboard' },
          { label: 'Risk Management', subtitle: 'Dashboard' },
          { label: 'Net Zero Carbon', subtitle: 'Dashboard' },
          { label: 'Cost Management', subtitle: 'Dashboard' },
          { label: 'Fund Management', subtitle: 'Dashboard' },
          { label: 'Data Management', subtitle: 'Dashboard' },
        ].map((dash, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:border-green-200 transition-colors cursor-pointer group">
            <div className="mb-2 text-[#22c55e] opacity-50 group-hover:opacity-100 transition-opacity">
               <Activity size={16} />
            </div>
            <p className="text-[10px] font-bold text-gray-900 uppercase tracking-tighter">{dash.label}</p>
            <p className="text-[10px] font-medium text-gray-400">{dash.subtitle}</p>
            <p className="text-[8px] text-gray-400 mt-2 line-clamp-2">Get complete overview of all your project deliverables.</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Project Lists</h3>
            <p className="text-xs text-gray-400">Manage/open/add to favourites.</p>
          </div>

          <div className="flex items-center space-x-3">
             <button className="flex items-center space-x-2 text-xs text-gray-500 hover:text-red-500 transition-colors">
               <Trash2 size={16} />
               <span>Delete</span>
             </button>
             <button className="flex items-center space-x-2 text-xs text-gray-500 hover:text-blue-500 transition-colors">
               <Download size={16} />
               <span>Export</span>
             </button>
             <button className="bg-[#22c55e] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-2 shadow-lg shadow-green-100 hover:bg-green-600 transition-colors">
               <Plus size={16} />
               <span>Add new Project</span>
             </button>
             <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
               <input 
                type="text" 
                placeholder="Search" 
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs w-64 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all"
               />
             </div>
             <button className="flex items-center space-x-2 text-xs text-gray-500 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
               <Filter size={16} />
               <span>Filters</span>
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-y border-gray-100">
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider"></th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Name</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Type</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Sector</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Location</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Stage</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Project Owner</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {PROJECTS.map((project, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50 transition-colors cursor-pointer group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded text-green-500 focus:ring-green-500 h-4 w-4 border-gray-300" />
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-gray-900">{project.name}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{project.type}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{project.sector}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{project.location}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{project.stage}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      project.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      <span className={`w-1 h-1 rounded-full mr-1.5 ${project.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-500">{project.owner}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-gray-900 transition-colors">•••</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;