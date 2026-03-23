import { Bell, Settings, Search, Menu, Globe, LayoutGrid, Users, Briefcase, BarChart3, CheckSquare, MessageSquare } from 'lucide-react';

export default function Navbar() {
  const menuItems = [
    { name: 'Projects', icon: <LayoutGrid size={16} />, active: true },
    { name: 'Customers', icon: <Users size={16} /> },
    { name: 'Analytics', icon: <BarChart3 size={16} /> },
    { name: 'Tasks', icon: <CheckSquare size={16} /> },
    { name: 'Meetings', icon: <MessageSquare size={16} /> },
    { name: 'Team', icon: <Briefcase size={16} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md px-6 py-2.5">
      <div className="flex items-center justify-between">
        {/* Left: Logo and Menu */}
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 font-black text-white shadow-lg shadow-indigo-200">
              A
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-black tracking-tighter text-gray-900">ABHR</span>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Platform</span>
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-1">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href="#"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  item.active 
                    ? 'bg-indigo-50 text-indigo-600' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item.icon}
                {item.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex relative items-center mr-4">
            <Search className="absolute left-3 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search projects, units..." 
              className="h-9 w-64 rounded-full border border-gray-100 bg-gray-50/50 pl-10 pr-4 text-xs font-medium outline-none focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-50"
            />
          </div>

          <div className="flex items-center gap-1 border-r border-gray-100 pr-3 mr-1">
            <button className="rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600">
              <Globe size={18} />
            </button>
            <button className="relative rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600">
              <Bell size={18} />
              <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>
            <button className="rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600">
              <Settings size={18} />
            </button>
          </div>

          <div className="flex items-center gap-3 pl-2">
            <div className="flex flex-col items-end leading-tight">
              <span className="text-xs font-bold text-gray-900">Alex Rivera</span>
              <span className="text-[10px] font-medium text-gray-400">Admin Account</span>
            </div>
            <div className="h-9 w-9 overflow-hidden rounded-xl border-2 border-white bg-gray-100 shadow-sm">
              <img
                src="https://picsum.photos/seed/admin/64/64"
                alt="Profile"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <button className="xl:hidden rounded-lg p-2 text-gray-400 hover:bg-gray-50">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}
