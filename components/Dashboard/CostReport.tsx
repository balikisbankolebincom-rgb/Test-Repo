
import React from 'react';
import { Plus, Upload, Download, Filter, Maximize2, Trash2, ChevronDown } from 'lucide-react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { COST_BREAKDOWN_DATA, MOCK_CHART_DATA } from '../../constants';

const CostReportDashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-bold text-gray-900">Albert House</h2>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-black transition-colors">
            <Upload size={16} />
            <span>Upload Excel</span>
          </button>
          <button className="flex items-center space-x-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors">
            <Download size={16} />
            <span>Download Excel</span>
          </button>
        </div>
      </div>

      {/* Cost Summary Grid */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 mb-6">Cost Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-9 gap-4 text-center">
          <div className="col-span-1 border-r border-gray-100 pr-4 flex flex-col justify-center">
             <p className="text-[10px] font-bold text-gray-400 mb-1 uppercase">Contract Sum</p>
             <p className="text-lg font-bold text-gray-900">£264,000.00</p>
          </div>
          {[
            { label: 'Aquisition', sum: '£264,000.00', cost: '£264,000.00' },
            { label: 'Construction', sum: '£264,000.00', cost: '£264,000.00' },
            { label: 'Renewal', sum: '£264,000.00', cost: '£264,000.00' },
            { label: 'Operation', sum: '£264,000.00', cost: '£264,000.00' },
            { label: 'Maintenance', sum: '£264,000.00', cost: '£264,000.00' },
            { label: 'End of Life', sum: '£264,000.00', cost: '£264,000.00' },
            { label: 'Change Control', sum: '£264,000.00', cost: '£264,000.00' },
            { label: 'Others', sum: '£264,000.00', cost: '£264,000.00' },
          ].map((item, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-[10px] font-bold text-gray-900 mb-2">{item.label}</p>
              <div className="bg-gray-50 p-2 rounded">
                 <p className="text-[9px] text-gray-400 font-bold uppercase">£264,000.00</p>
                 <p className="text-[9px] text-gray-400">Cost to Date</p>
                 <p className="text-[9px] text-gray-900 font-bold">£264,000.00</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cost Summary Breakdown Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 bg-gray-50 flex items-center justify-between border-b border-gray-100">
           <h4 className="text-xs font-bold text-gray-900 uppercase">Cost Summary Breakdown</h4>
           <div className="flex items-center space-x-2">
             <button className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-gray-200 rounded text-[10px] font-bold text-gray-700 hover:bg-gray-100">
               <Plus size={12} /> <span>Add new column</span>
             </button>
             <button className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-gray-200 rounded text-[10px] font-bold text-gray-700 hover:bg-gray-100">
               <Plus size={12} /> <span>Add new section</span>
             </button>
             <button className="p-1.5 text-gray-400 hover:text-gray-900"><Maximize2 size={14}/></button>
             <button className="p-1.5 text-gray-400 hover:text-gray-900"><Filter size={14}/></button>
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[10px] text-left">
            <thead className="bg-[#fdfdfd]">
              <tr className="border-b border-gray-100">
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">ICMS2</th>
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">Item</th>
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">Contract Sum</th>
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">Certified Payments</th>
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">Accrued Payments</th>
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">Total Expenditure</th>
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">Variance Total</th>
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">Variance Period</th>
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">Updated At</th>
                <th className="px-4 py-3 font-bold text-gray-400 uppercase tracking-tight">Actions</th>
              </tr>
            </thead>
            <tbody>
              {COST_BREAKDOWN_DATA.map((row, idx) => (
                <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                   <td className="px-4 py-3 text-gray-400">{row.icms2}</td>
                   <td className="px-4 py-3 text-gray-700 font-medium">{row.item}</td>
                   <td className="px-4 py-3 font-medium text-gray-900">£{row.contractSum.toFixed(1)}</td>
                   <td className="px-4 py-3 text-gray-600">£{row.certifiedPayments.toFixed(1)}</td>
                   <td className="px-4 py-3 text-gray-600">£{row.accruedPayments.toFixed(1)}</td>
                   <td className="px-4 py-3 text-gray-600">£{row.totalExpenditure.toFixed(1)}</td>
                   <td className="px-4 py-3 text-gray-600">£{row.varianceTotal.toFixed(1)}</td>
                   <td className="px-4 py-3 text-gray-600">£{row.variancePeriod.toFixed(1)}</td>
                   <td className="px-4 py-3 text-gray-400">{row.updatedAt}</td>
                   <td className="px-4 py-3 text-right">
                     <button className="p-1 text-gray-300 hover:text-red-500 transition-colors">
                       <Trash2 size={12}/>
                     </button>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cashflow Chart Section */}
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
          <h4 className="text-sm font-bold text-gray-900 w-full md:w-auto">Cashflow</h4>
          
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#82ca9d]"></span>
                <span className="text-[11px] font-bold text-gray-700">Forecast</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22d3ee]"></span>
                <span className="text-[11px] font-bold text-gray-700">Actual</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="relative group">
                <button className="flex items-center space-x-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] font-bold text-gray-700 hover:bg-gray-100 transition-colors">
                  <span>All Months</span>
                  <ChevronDown size={12} />
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center space-x-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-[11px] font-bold text-gray-700 hover:bg-gray-100 transition-colors">
                  <span>Bar</span>
                  <ChevronDown size={12} />
                </button>
              </div>
            </div>
          </div>

          <button className="p-1.5 text-gray-300 hover:text-[#22c55e] transition-colors w-full md:w-auto flex justify-end">
            <Filter size={18}/>
          </button>
        </div>

        <div className="h-[400px] w-full">
           <ResponsiveContainer width="100%" height="100%">
             <ComposedChart data={MOCK_CHART_DATA}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
               <XAxis 
                  dataKey="name" 
                  fontSize={10} 
                  axisLine={false} 
                  tickLine={false} 
                  dy={10}
                  tick={{fill: '#9ca3af'}}
               />
               <YAxis 
                  fontSize={10} 
                  axisLine={false} 
                  tickLine={false} 
                  tickFormatter={(val) => val.toLocaleString()}
                  tick={{fill: '#9ca3af'}}
               />
               <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
               />
               <Legend 
                  verticalAlign="top" 
                  align="center" 
                  iconType="rect" 
                  wrapperStyle={{paddingBottom: '40px', fontSize: '11px', fontWeight: 'bold'}} 
               />
               <Bar 
                  dataKey="monthly" 
                  name="Forecast Monthly" 
                  fill="#82ca9d" 
                  barSize={60}
               />
               <Line 
                  type="monotone" 
                  dataKey="cumulative" 
                  name="Forecast Cumulative" 
                  stroke="#22d3ee" 
                  strokeWidth={2} 
                  dot={{r: 3, fill: '#22d3ee', strokeWidth: 0}}
                  activeDot={{r: 5, strokeWidth: 0}}
               />
             </ComposedChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default CostReportDashboard;
