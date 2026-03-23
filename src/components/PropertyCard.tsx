import React from 'react';
import { ChevronLeft, MapPin, Calendar, Clock, RefreshCw } from 'lucide-react';

export default function PropertyCard() {
  return (
    <div className="flex flex-col gap-6">
      {/* Back Button */}
      <button className="flex w-fit items-center gap-2 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700">
        <ChevronLeft size={18} />
        Go Back
      </button>

      {/* Main Card */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {/* Thumbnail */}
          <div className="relative h-24 w-24 overflow-hidden rounded-xl bg-gray-100 sm:h-32 sm:w-32">
            <img
              src="https://picsum.photos/seed/condo/200/200"
              alt="Property"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute left-2 top-2 rounded-md bg-indigo-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              Coming Soon
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold text-gray-900">The Victowns</h1>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <MapPin size={14} className="text-gray-400" />
              <span>By, North York</span>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-50 pt-6 sm:grid-cols-4">
          <InfoBox label="Intersection" value="Sheppard & Victoria" icon={<MapPin size={14} />} />
          <InfoBox label="Early Closing" value="Q4 2025" icon={<Calendar size={14} />} />
          <InfoBox label="Late Closing" value="Q2 2026" icon={<Clock size={14} />} />
          <InfoBox label="Last Update" value="Mar 23, 2026" icon={<RefreshCw size={14} />} />
        </div>
      </div>
    </div>
  );
}

function InfoBox({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
        {icon}
        {label}
      </div>
      <div className="text-sm font-medium text-gray-900">{value}</div>
    </div>
  );
}
