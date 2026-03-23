export default function ProjectOverview() {
  const toc = [
    'Development Detail',
    'Price List',
    'Project Overview',
    'Location',
    'Neighborhood Highlights',
    'Transit and Accessibility',
    'City Growth & Development',
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Table of Contents Sidebar */}
      <div className="lg:col-span-3">
        <div className="sticky top-24 flex flex-col gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-sm font-bold text-gray-900 flex items-center justify-between">
            Table of Contents
            <span className="text-xs text-gray-400">↑</span>
          </h3>
          <ul className="flex flex-col gap-2">
            {toc.map((item, i) => (
              <li key={i}>
                <a 
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`block py-1.5 text-xs font-medium transition-colors ${
                    i === 0 ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-9 flex flex-col gap-12">
        <section id="project-overview" className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-gray-900">Project Overview:</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Autumn at University District Condos is an exciting new condominium project located in the vibrant city of Calgary. Developed by Homes by AVI, this pre-construction development is set to redefine elegant living by providing residents with all the essential elements for a comfortable and modern lifestyle. Located in the University District of Calgary, this project is poised to offer a unique living experience in a thriving community.
          </p>
        </section>

        <section id="location" className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-gray-900">Location:</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Autumn at University District Condos is situated in the University District of Calgary, Alberta. This prime location places it within close proximity to the University of Calgary and provides easy access to all the amenities, services, and cultural attractions in this dynamic and growing city.
          </p>
        </section>

        <section id="neighborhood-highlights" className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-gray-900">Neighborhood Highlights:</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Walking distance to University of Calgary',
              'Close to Market Mall and local retail',
              'Easy access to Crowchild Trail',
              'Surrounded by parks and green spaces',
              'Near Foothills Medical Centre',
              'Vibrant community with cafes and dining'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-gray-600 bg-white p-4 rounded-xl border border-gray-50 shadow-sm">
                <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
