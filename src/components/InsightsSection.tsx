import { TrendingUp, Users, MousePointer2, Eye, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function InsightsSection() {
  const stats = [
    { label: 'Total Views', value: '12,482', trend: '+12%', up: true, icon: <Eye size={18} /> },
    { label: 'Active Leads', value: '482', trend: '+5%', up: true, icon: <Users size={18} /> },
    { label: 'Click Rate', value: '8.4%', trend: '-2%', up: false, icon: <MousePointer2 size={18} /> },
    { label: 'Interest Level', value: 'High', trend: 'Stable', up: true, icon: <TrendingUp size={18} /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-indigo-100 transition-all">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-gray-900 tracking-tight">{stat.value}</span>
              <span className={`flex items-center text-[10px] font-black ${stat.up ? 'text-emerald-500' : 'text-rose-500'}`}>
                {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {stat.trend}
              </span>
            </div>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
