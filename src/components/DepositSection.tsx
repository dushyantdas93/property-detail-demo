export default function DepositSection() {
  return (
    <div className="flex flex-col gap-6">
      {/* Map Section */}
      <div className="h-[300px] overflow-hidden rounded-3xl border border-gray-100 bg-gray-50 shadow-sm relative group">
        <img
          src="https://picsum.photos/seed/map-calgary/1200/800"
          alt="Map"
          className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-6 w-6 rounded-full bg-indigo-600 border-4 border-white shadow-xl animate-pulse"></div>
        </div>
        <div className="absolute bottom-4 left-4 flex flex-col gap-1 rounded-xl bg-white/80 backdrop-blur-md p-1 shadow-lg border border-white/20">
           <button className="h-8 w-8 text-lg font-black text-gray-600 hover:bg-white rounded-lg transition-all">+</button>
           <div className="h-px bg-gray-200/50 mx-1"></div>
           <button className="h-8 w-8 text-lg font-black text-gray-600 hover:bg-white rounded-lg transition-all">-</button>
        </div>
        <div className="absolute top-4 right-4 rounded-full bg-white/90 backdrop-blur-md px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-gray-900 shadow-lg border border-white/20">
          Calgary, AB
        </div>
      </div>

      {/* Deposit Structure */}
      <div className="flex flex-col gap-6 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex flex-col">
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Deposit Structure</h2>
          <span className="text-xs font-medium text-gray-400">Flexible payment milestones</span>
        </div>
        
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-indigo-50/50 border border-indigo-50">
            <div className="h-8 w-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-xs">5%</div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-900">Initial Deposit</span>
              <span className="text-[10px] font-medium text-gray-500">With Mortgage Pre-approval</span>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-50">
            <div className="h-8 w-8 rounded-xl bg-gray-200 flex items-center justify-center text-gray-600 font-black text-xs">5%</div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-900">Second Milestone</span>
              <span className="text-[10px] font-medium text-gray-500">Payable in 3 Months</span>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-50">
            <div className="h-8 w-8 rounded-xl bg-gray-200 flex items-center justify-center text-gray-600 font-black text-xs">10%</div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-900">Final Deposit</span>
              <span className="text-[10px] font-medium text-gray-500">Payable in 12 Months</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
