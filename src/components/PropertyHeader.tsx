import { Star, Heart, Bookmark, Building2, Bed, Bath, Maximize, Layers, Users, Calendar, Share2, ExternalLink, ShieldCheck } from 'lucide-react';

export default function PropertyHeader() {
  const features = [
    { icon: <Building2 size={16} />, label: 'Preconstruction' },
    { icon: <Building2 size={16} />, label: 'Condo' },
    { icon: <Bed size={16} />, label: '1 - 2 Bedrooms' },
    { icon: <Bath size={16} />, label: '1 - 2 Bathrooms' },
    { icon: <Maximize size={16} />, label: '461 - 863 Sqft' },
    { icon: <Layers size={16} />, label: '6 Storeys' },
    { icon: <Users size={16} />, label: '162 Suites' },
    { icon: <Calendar size={16} />, label: 'Occup 2026' },
  ];

  return (
    <div className="flex flex-col gap-6 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-8">
        {/* Left Side: Title and Description */}
        <div className="flex-1 flex flex-col gap-5">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-600 to-violet-700 flex items-center justify-center p-3 shadow-lg shadow-indigo-100">
               <span className="text-white font-black text-sm text-center leading-tight tracking-tighter uppercase italic">Autumn <br/> <span className="text-[9px] opacity-70 font-bold not-italic">DISTRICT</span></span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">Autumn at University District</h1>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-emerald-600 border border-emerald-100">
                  <ShieldCheck size={12} />
                  Verified Project
                </div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed max-w-4xl font-medium">
                Autumn at University District Condos is an exciting new condominium project located in the vibrant city of Calgary. Developed by Homes by AVI, this pre-construction development is set to redefine elegant living by providing residents with all the essential elements for a comfortable and modern lifestyle.
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-1">
                <button className="rounded-xl bg-gray-900 px-6 py-2.5 text-xs font-black text-white transition-all hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-100">
                  Secure Your Unit Now
                </button>
                <button className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-2.5 text-xs font-bold text-gray-600 transition-all hover:bg-gray-50">
                  <ExternalLink size={14} />
                  View Brochure
                </button>
              </div>
            </div>
          </div>

          {/* Feature Icons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mt-2">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-gray-50 bg-gray-50/30 p-4 transition-all hover:bg-white hover:border-indigo-100 hover:shadow-md group">
                <div className="text-gray-400 group-hover:text-indigo-600 transition-colors">{f.icon}</div>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight text-center">{f.label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-gray-50 pt-5 mt-2">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                ))}
                <span className="ml-1 text-xs font-bold text-gray-900">4.8 <span className="text-gray-400 font-medium">(124 Reviews)</span></span>
              </div>
              <div className="h-4 w-px bg-gray-100"></div>
              <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Updated: Dec 30, 2023</span>
            </div>
            
            <div className="flex items-center gap-4">
               <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/user${i}/32/32`} className="h-7 w-7 rounded-full border-2 border-white" alt="User" referrerPolicy="no-referrer" />
                  ))}
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-gray-100 text-[10px] font-bold text-gray-500">+12</div>
               </div>
               <span className="text-[11px] font-bold text-gray-500">Interested Leads</span>
            </div>
          </div>
        </div>

        {/* Right Side: Price and Actions */}
        <div className="flex flex-col items-end gap-6 min-w-[200px]">
          <div className="text-right bg-indigo-50/50 p-6 rounded-3xl border border-indigo-50 w-full">
            <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Starting from</div>
            <div className="text-4xl font-black text-indigo-600 tracking-tighter">$300,000</div>
            <div className="text-[10px] font-bold text-indigo-400 mt-1">Estimated $1,450/mo</div>
          </div>
          <div className="flex items-center gap-2 w-full">
            <button className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-gray-100 bg-white py-3 text-xs font-bold text-gray-600 transition-all hover:bg-red-50 hover:text-red-500 hover:border-red-100">
              <Heart size={16} />
              Favorite
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-gray-100 bg-white py-3 text-xs font-bold text-gray-600 transition-all hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-100">
              <Share2 size={16} />
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
