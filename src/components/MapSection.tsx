import { Search, Map as MapIcon, Satellite, X, Eye } from 'lucide-react';
import { useState } from 'react';

export default function MapSection() {
  const [view, setView] = useState<'map' | 'satellite'>('map');
  const [customerView, setCustomerView] = useState(false);

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="relative flex-1 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        {/* Map Placeholder */}
        <div className="absolute inset-0 bg-[#E5E3DF]">
          <img
            src="https://picsum.photos/seed/map/1200/800?grayscale"
            alt="Map"
            className="h-full w-full object-cover opacity-50 mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
          {/* Mock Marker */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="h-8 w-8 rounded-full bg-indigo-600/20 p-2 ring-2 ring-indigo-600">
                <div className="h-full w-full rounded-full bg-indigo-600 shadow-lg"></div>
              </div>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-3 py-1.5 text-xs font-bold shadow-md">
                The Victowns
              </div>
            </div>
          </div>
        </div>

        {/* Top Controls */}
        <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center gap-3">
          {/* View Toggle */}
          <div className="flex overflow-hidden rounded-lg bg-white p-1 shadow-md">
            <button
              onClick={() => setView('map')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold transition-colors ${
                view === 'map' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-gray-50'
              } rounded-md`}
            >
              <MapIcon size={14} />
              Map
            </button>
            <button
              onClick={() => setView('satellite')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold transition-colors ${
                view === 'satellite' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-gray-50'
              } rounded-md`}
            >
              <Satellite size={14} />
              Satellite
            </button>
          </div>

          {/* Search Input */}
          <div className="relative flex flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Enter Location for Direction"
              className="w-full rounded-lg border-none bg-white py-2.5 pl-10 pr-4 text-sm shadow-md outline-none ring-0 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Buttons */}
          <button className="flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-gray-600 shadow-md transition-colors hover:bg-gray-50">
            <X size={14} />
            Clear Direction
          </button>

          <button
            onClick={() => setCustomerView(!customerView)}
            className={`flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-bold shadow-md transition-colors ${
              customerView ? 'bg-emerald-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Eye size={14} />
            Customer View
          </button>
        </div>

        {/* Zoom Controls (Mock) */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-1 rounded-lg bg-white p-1 shadow-md">
          <button className="flex h-8 w-8 items-center justify-center text-lg font-bold text-gray-600 hover:bg-gray-50">
            +
          </button>
          <div className="h-px bg-gray-100"></div>
          <button className="flex h-8 w-8 items-center justify-center text-lg font-bold text-gray-600 hover:bg-gray-50">
            -
          </button>
        </div>
      </div>
    </div>
  );
}
