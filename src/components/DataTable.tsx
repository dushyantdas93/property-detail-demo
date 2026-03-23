import { ArrowUpDown, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

interface UnitData {
  id: string;
  unitName: string;
  modelCost: string;
  beds: number;
  baths: number;
  garage: number;
  sqft: number;
  lotDepth: string;
  parking: 'Yes' | 'No' | 'NA';
  basement: 'Yes' | 'No' | 'NA';
  launchPrice: string;
  available: 'Yes' | 'No';
  incentive: string;
  promotion: string;
}

const dummyData: UnitData[] = [
  {
    id: '1',
    unitName: 'Model A-1',
    modelCost: '$849,900',
    beds: 3,
    baths: 2.5,
    garage: 1,
    sqft: 1850,
    lotDepth: '110 ft',
    parking: 'Yes',
    basement: 'No',
    launchPrice: '$829,900',
    available: 'Yes',
    incentive: '$10k Credit',
    promotion: 'Free AC',
  },
  {
    id: '2',
    unitName: 'Model B-2',
    modelCost: '$925,000',
    beds: 4,
    baths: 3,
    garage: 2,
    sqft: 2200,
    lotDepth: '120 ft',
    parking: 'Yes',
    basement: 'Yes',
    launchPrice: '$899,000',
    available: 'No',
    incentive: 'None',
    promotion: 'None',
  },
  {
    id: '3',
    unitName: 'Model C-1',
    modelCost: '$799,000',
    beds: 2,
    baths: 2,
    garage: 1,
    sqft: 1600,
    lotDepth: '100 ft',
    parking: 'No',
    basement: 'NA',
    launchPrice: '$785,000',
    available: 'Yes',
    incentive: '5% Down',
    promotion: 'Standard',
  },
];

export default function DataTable() {
  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/50">
                <HeaderCell label="Unit Name" />
                <HeaderCell label="Model Cost" />
                <HeaderCell label="Beds" />
                <HeaderCell label="Baths" />
                <HeaderCell label="Garage" />
                <HeaderCell label="Sqft" />
                <HeaderCell label="Lot Depth" />
                <HeaderCell label="Parking" />
                <HeaderCell label="Basement" />
                <HeaderCell label="Launch Price" />
                <HeaderCell label="Available" />
                <HeaderCell label="Incentive" />
                <HeaderCell label="Promotion" />
                <th className="px-4 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {dummyData.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-gray-50/50">
                  <td className="px-4 py-4 font-medium text-gray-900">{row.unitName}</td>
                  <td className="px-4 py-4 text-gray-600">{row.modelCost}</td>
                  <td className="px-4 py-4 text-gray-600">{row.beds}</td>
                  <td className="px-4 py-4 text-gray-600">{row.baths}</td>
                  <td className="px-4 py-4 text-gray-600">{row.garage}</td>
                  <td className="px-4 py-4 text-gray-600">{row.sqft}</td>
                  <td className="px-4 py-4 text-gray-600">{row.lotDepth}</td>
                  <td className="px-4 py-4">
                    <Badge type={row.parking} />
                  </td>
                  <td className="px-4 py-4">
                    <Badge type={row.basement} />
                  </td>
                  <td className="px-4 py-4 text-gray-600">{row.launchPrice}</td>
                  <td className="px-4 py-4">
                    <Badge type={row.available} />
                  </td>
                  <td className="px-4 py-4 text-gray-600">{row.incentive}</td>
                  <td className="px-4 py-4 text-gray-600">{row.promotion}</td>
                  <td className="px-4 py-4 text-right">
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-gray-50 px-6 py-4">
          <span className="text-xs font-medium text-gray-500">Showing 1 of 1</span>
          <div className="flex items-center gap-2">
            <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-50">
              <ChevronLeft size={18} />
            </button>
            <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 disabled:opacity-50">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeaderCell({ label }: { label: string }) {
  return (
    <th className="px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-gray-400">
      <div className="flex items-center gap-1.5">
        {label}
        <ArrowUpDown size={12} className="cursor-pointer hover:text-gray-600" />
      </div>
    </th>
  );
}

function Badge({ type }: { type: 'Yes' | 'No' | 'NA' }) {
  const styles = {
    Yes: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    No: 'bg-red-50 text-red-600 border-red-100',
    NA: 'bg-gray-50 text-gray-500 border-gray-100',
  };

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${styles[type]}`}
    >
      {type}
    </span>
  );
}
