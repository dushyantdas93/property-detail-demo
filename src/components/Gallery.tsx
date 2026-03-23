import { useState } from 'react';

export default function Gallery() {
  const images = [
    'https://picsum.photos/seed/condo1/1200/600',
    'https://picsum.photos/seed/condo2/1200/600',
    'https://picsum.photos/seed/condo3/1200/600',
    'https://picsum.photos/seed/condo4/1200/600',
    'https://picsum.photos/seed/condo5/1200/600',
    'https://picsum.photos/seed/condo6/1200/600',
    'https://picsum.photos/seed/condo7/1200/600',
    'https://picsum.photos/seed/condo8/1200/600',
    'https://picsum.photos/seed/condo9/1200/600',
    'https://picsum.photos/seed/condo10/1200/600',
    'https://picsum.photos/seed/condo11/1200/600',
    'https://picsum.photos/seed/condo12/1200/600',
  ];

  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-2">
      {/* Main Image */}
      <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
        <img
          src={images[active]}
          alt="Property View"
          className="h-full w-full object-cover transition-opacity duration-500"
          referrerPolicy="no-referrer"
        />
        {/* Navigation Arrows (Mock) */}
        <button 
          onClick={() => setActive((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-md hover:bg-white/40"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button 
          onClick={() => setActive((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-md hover:bg-white/40"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`relative h-20 w-32 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
              active === i ? 'border-indigo-600 ring-2 ring-indigo-600/20' : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <img src={img} alt={`Thumb ${i}`} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
          </button>
        ))}
      </div>
    </div>
  );
}
