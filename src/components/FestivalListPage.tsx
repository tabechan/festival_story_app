import React from 'react';
import { MapPin, Calendar } from 'lucide-react';

interface FestivalListPageProps {
  onBack: () => void;
}

const festivals = [
  {
    id: 1,
    name: '青森ねぶた祭',
    location: '青森県青森市',
    date: '8月2日〜7日',
    description: '勇壮な武者絵が描かれた大型のねぶたが練り歩く、青森の夏の風物詩',
    unlocksStory: '再会の太鼓',
    color: 'var(--festival-blue)'
  },
  {
    id: 2,
    name: '京都祇園祭',
    location: '京都府京都市',
    date: '7月1日〜31日',
    description: '千年以上の歴史を持つ山鉾巡行で有名な京都の夏祭り',
    unlocksStory: '光の狐火',
    color: 'var(--festival-red)'
  },
  {
    id: 3,
    name: '秋田竿燈まつり',
    location: '秋田県秋田市',
    date: '8月3日〜6日',
    description: '無数の提灯が付いた竿燈を巧みに操る秋田の夏祭り',
    unlocksStory: '風の舞姫',
    color: 'var(--festival-yellow)'
  },
  {
    id: 4,
    name: '長岡まつり',
    location: '新潟県長岡市',
    date: '8月1日〜3日',
    description: '日本三大花火大会の一つ、長岡大花火大会で有名な夏祭り',
    unlocksStory: '炎の花火と兄妹',
    color: 'var(--festival-pink)'
  },
  {
    id: 5,
    name: '徳島阿波おどり',
    location: '徳島県徳島市',
    date: '8月12日〜15日',
    description: '「踊る阿呆に見る阿呆」で有名な徳島の伝統芸能',
    unlocksStory: '海鳴りの巨人',
    color: 'var(--festival-green)'
  },
  {
    id: 6,
    name: '札幌雪まつり',
    location: '北海道札幌市',
    date: '2月上旬',
    description: '雪と氷の芸術作品が大通公園を彩る冬の一大イベント',
    unlocksStory: '雪灯りの約束',
    color: 'var(--festival-blue)'
  },
  {
    id: 7,
    name: '熊本火の国まつり',
    location: '熊本県熊本市',
    date: '8月第1土・日曜日',
    description: '炎のパフォーマンスと総踊りで熊本の夜を彩る夏祭り',
    unlocksStory: '炎舞の狼',
    color: 'var(--festival-red)'
  },
  {
    id: 8,
    name: '名古屋まつり',
    location: '愛知県名古屋市',
    date: '10月中旬',
    description: '華やかな山車行列と郷土英傑行列が名古屋の街を練り歩く',
    unlocksStory: '龍神の渡御',
    color: 'var(--festival-yellow)'
  },
  {
    id: 9,
    name: '仙台七夕まつり',
    location: '宮城県仙台市',
    date: '8月6日〜8日',
    description: '色とりどりの七夕飾りが商店街を彩る、東北三大祭りのひとつ',
    unlocksStory: '星降る再生',
    color: 'var(--festival-pink)'
  },
  {
    id: 10,
    name: '関西万博プレ祭',
    location: '大阪府大阪市',
    date: '2024年〜2025年',
    description: '2025年大阪・関西万博に向けた前夜祭イベント',
    unlocksStory: '未来への大舞台',
    color: 'var(--festival-green)'
  },
];

export function FestivalListPage({ onBack }: FestivalListPageProps) {
  return (
    <div className="py-4">
      <h2 className="text-xl font-bold text-black mb-6 text-center">全国の対象お祭り一覧</h2>
      
      <div className="space-y-4">
        {festivals.map((festival) => (
          <div
            key={festival.id}
            className="p-4 border-3 border-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            style={{ backgroundColor: festival.color }}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold text-black">{festival.name}</h3>
              <div
                className="w-6 h-6 rounded-full border-2 border-black"
                style={{ backgroundColor: festival.color }}
              ></div>
            </div>
            
            <div className="flex items-center gap-2 mb-2">
              <MapPin size={16} className="text-black" />
              <span className="text-sm text-black">{festival.location}</span>
            </div>
            
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={16} className="text-black" />
              <span className="text-sm text-black">{festival.date}</span>
            </div>
            
            <p className="text-sm text-black mb-3">{festival.description}</p>
            
            <div className="bg-white bg-opacity-50 border-2 border-black rounded-lg p-2">
              <span className="text-xs font-bold text-black">
                アンロックストーリー: 「{festival.unlocksStory}」
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}