import { FileText, Download, FileImage, FileCode } from 'lucide-react';

export default function DocumentsSection() {
  const docs = [
    { name: 'Full Brochure 2024', size: '12.4 MB', type: 'PDF', icon: <FileText className="text-red-500" /> },
    { name: 'Floorplans - Phase 1', size: '8.2 MB', type: 'PDF', icon: <FileText className="text-red-500" /> },
    { name: 'Price List - Mar 2026', size: '1.1 MB', type: 'XLS', icon: <FileCode className="text-emerald-500" /> },
    { name: 'Site Map High-Res', size: '24.5 MB', type: 'IMG', icon: <FileImage className="text-indigo-500" /> },
  ];

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-gray-900 tracking-tight">Project Documents</h2>
        <button className="text-xs font-bold text-indigo-600 hover:underline">Download All (.zip)</button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {docs.map((doc, i) => (
          <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-gray-50 bg-gray-50/30 hover:bg-white hover:border-indigo-100 transition-all group cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center">
                {doc.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900">{doc.name}</span>
                <span className="text-[10px] font-medium text-gray-400">{doc.type} • {doc.size}</span>
              </div>
            </div>
            <button className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
              <Download size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
