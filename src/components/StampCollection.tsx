import React from 'react';
import goshuinImage from 'figma:asset/0b100d3865803482f89c75dfe12ba20414be9dfa.png';

interface StampCollectionProps {
  collectedStamps: number[];
  onStampClick: (stampId: number) => void;
}

const stamps = [
  { id: 1, name: '青森ねぶた祭', color: 'var(--festival-blue)' },
  { id: 2, name: '京都祇園祭', color: 'var(--festival-pink)' },
  { id: 3, name: '秋田竿燈まつり', color: 'var(--festival-green)' },
  { id: 4, name: '長岡まつり', color: 'var(--festival-red)' },
  { id: 5, name: '徳島阿波おどり', color: 'var(--festival-yellow)' },
  { id: 6, name: '札幌雪まつり', color: 'var(--festival-blue)' },
  { id: 7, name: '熊本火の国まつり', color: 'var(--festival-red)' },
  { id: 8, name: '名古屋まつり', color: 'var(--festival-green)' },
  { id: 9, name: '仙台七夕まつり', color: 'var(--festival-pink)' },
  { id: 10, name: '関西万博プレ祭', color: 'var(--festival-yellow)' },
];

export function StampCollection({ collectedStamps, onStampClick }: StampCollectionProps) {
  return (
    <section className="mb-8 mt-4">
      <h2 className="text-lg font-bold mb-6 text-black">御朱印コレクション</h2>
      
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max px-2">
          {stamps.map((stamp) => {
            const isCollected = collectedStamps.includes(stamp.id);
            
            return (
              <button
                key={stamp.id}
                onClick={() => onStampClick(stamp.id)}
                className={`flex-shrink-0 w-20 h-20 rounded-full border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] transition-all overflow-hidden ${isCollected ? '' : 'bg-gray-200'}`}
                style={{
                  backgroundColor: isCollected ? stamp.color : '#e5e7eb'
                }}
              >
                <div className="w-full h-full rounded-full flex items-center justify-center p-1">
                  {isCollected ? (
                    <img
                      src={goshuinImage}
                      alt={stamp.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <div className="text-xs font-bold text-black text-center leading-tight">
                      {stamp.name.slice(0, 2)}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}