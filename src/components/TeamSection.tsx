import { Mail, Phone, MessageSquare, ShieldCheck } from 'lucide-react';

export default function TeamSection() {
  const agents = [
    { name: 'Sarah Jenkins', role: 'Senior Sales Agent', phone: '+1 (403) 555-0123', email: 'sarah@abhr.com', img: 'https://picsum.photos/seed/agent1/64/64' },
    { name: 'Michael Chen', role: 'Project Specialist', phone: '+1 (403) 555-0124', email: 'michael@abhr.com', img: 'https://picsum.photos/seed/agent2/64/64' },
  ];

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Assigned Team</h2>
          <span className="text-xs font-medium text-gray-400">Dedicated agents for this project</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-indigo-600">
          <ShieldCheck size={12} />
          Certified
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {agents.map((agent, i) => (
          <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-gray-50 bg-gray-50/30">
            <div className="flex items-center gap-4">
              <img src={agent.img} className="h-12 w-12 rounded-xl object-cover border-2 border-white shadow-sm" alt={agent.name} referrerPolicy="no-referrer" />
              <div className="flex flex-col">
                <span className="text-sm font-black text-gray-900">{agent.name}</span>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-tight">{agent.role}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="h-9 w-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                <Phone size={16} />
              </button>
              <button className="h-9 w-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                <Mail size={16} />
              </button>
              <button className="h-9 px-4 rounded-xl bg-indigo-600 text-white text-xs font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all">
                <MessageSquare size={14} />
                Chat
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
