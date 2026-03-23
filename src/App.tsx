import Navbar from './components/Navbar';
import PropertyHeader from './components/PropertyHeader';
import Gallery from './components/Gallery';
import DepositSection from './components/DepositSection';
import ProjectOverview from './components/ProjectOverview';
import SummaryBar from './components/SummaryBar';
import DataTable from './components/DataTable';
import InsightsSection from './components/InsightsSection';
import TeamSection from './components/TeamSection';
import DocumentsSection from './components/DocumentsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FD] font-sans text-gray-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      
      <main className="mx-auto max-w-[1600px] p-6 lg:p-10">
        <div className="flex flex-col gap-10">
          
          {/* Top Section: Insights & Stats */}
          <InsightsSection />

          {/* Header Section */}
          <PropertyHeader />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
            {/* Left Column: Gallery & Details */}
            <div className="xl:col-span-8 flex flex-col gap-10">
              <Gallery />
              <SummaryBar />
              
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Unit Inventory & Pricing</h2>
                    <span className="text-xs font-medium text-gray-400">Real-time availability and pricing models</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="rounded-xl bg-white px-5 py-2.5 text-xs font-black text-gray-600 shadow-sm border border-gray-100 hover:bg-gray-50 transition-all">
                      Export CSV
                    </button>
                    <button className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-black text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
                      Add New Unit
                    </button>
                  </div>
                </div>
                <DataTable />
              </div>

              <ProjectOverview />
            </div>

            {/* Right Column: Sidebar Info */}
            <div className="xl:col-span-4 flex flex-col gap-10">
              <DepositSection />
              <TeamSection />
              <DocumentsSection />
              
              {/* Quick Action Card */}
              <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100 flex flex-col gap-4">
                <h3 className="text-xl font-black tracking-tight">Ready to close?</h3>
                <p className="text-sm text-indigo-100 leading-relaxed">
                  Our specialists are ready to help you finalize the paperwork for this project.
                </p>
                <button className="mt-2 w-full rounded-xl bg-white py-3 text-sm font-black text-indigo-600 hover:bg-indigo-50 transition-all">
                  Request Closing Package
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-gray-100 bg-white p-12">
        <div className="mx-auto max-w-[1600px] flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-black text-white">A</div>
            <span className="text-sm font-black tracking-tighter text-gray-900 uppercase">ABHR Platform</span>
          </div>
          <div className="flex items-center gap-8 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Help Center</a>
          </div>
          <p className="text-xs text-gray-400 font-medium">© 2026 ABHR Real Estate CRM. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
