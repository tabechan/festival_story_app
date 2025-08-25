import React from 'react';

const sponsors = [
  { id: 1, name: '地域観光協会', bg: 'var(--festival-yellow)' },
  { id: 2, name: '伝統工芸品店', bg: 'var(--festival-pink)' },
  { id: 3, name: '郷土料理レストラン', bg: 'var(--festival-blue)' },
];

export function SponsorBanners() {
  return (
    <section className="mb-6">
      <h2 className="text-lg font-bold mb-4 text-black">スポンサー</h2>
      
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor.id}
              className="flex-shrink-0 w-48 h-20 border-3 border-black rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center"
              style={{ backgroundColor: sponsor.bg }}
            >
              <span className="text-sm font-bold text-black text-center px-4">
                {sponsor.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}