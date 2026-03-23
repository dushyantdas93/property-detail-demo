export default function SummaryBar() {
  const data = [
    { label: 'Dev Charge', value: '$12,500' },
    { label: 'Maint. Amount', value: '$0.65/sqft' },
    { label: 'Early Closing Qtr', value: 'Q4' },
    { label: 'Early Closing Year', value: '2025' },
    { label: 'Late Closing Qtr', value: 'Q2' },
    { label: 'Late Closing Year', value: '2026' },
    { label: 'Deposit Amount', value: '$85,000' },
    { label: 'No. of Deposits', value: '4' },
    { label: 'Deposit Days', value: '365' },
  ];

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-gray-100 bg-white p-1 shadow-sm">
      <div className="flex min-w-max items-center divide-x divide-gray-50">
        {data.map((item, idx) => (
          <div key={idx} className="flex flex-col gap-1 px-6 py-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              {item.label}
            </span>
            <span className="text-sm font-bold text-gray-900">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
