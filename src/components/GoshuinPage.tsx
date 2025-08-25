import React from 'react';
import { QrCode, CheckCircle } from 'lucide-react';
import goshuinImage from 'figma:asset/0b100d3865803482f89c75dfe12ba20414be9dfa.png';

interface GoshuinPageProps {
  stampId: number | null;
  onBack: () => void;
  onStampCollected: (stampId: number) => void;
  isCollected: boolean;
}

const stampData: { [key: number]: { name: string; color: string; description: string } } = {
  1: { name: '青森ねぶた祭', color: 'var(--festival-blue)', description: '勇壮な武者絵が描かれた大型のねぶたが練り歩く、青森の夏の風物詩です。' },
  2: { name: '京都祇園祭', color: 'var(--festival-pink)', description: '祇園囃子が響く中、山鉾が古都を彩る日本三大祭の一つです。' },
  3: { name: '秋田竿燈まつり', color: 'var(--festival-green)', description: '無数の提灯が風に揺れる竿燈の技が光る東北の夏祭りです。' },
  4: { name: '長岡まつり', color: 'var(--festival-red)', description: '戦争の悲劇を乗り越え、平和への願いを込めた花火大会で有名な祭りです。' },
  5: { name: '徳島阿波おどり', color: 'var(--festival-yellow)', description: '「踊る阿呆に見る阿呆、同じ阿呆なら踊らな損々」で有名な徳島の伝統芸能。' },
  6: { name: '札幌雪まつり', color: 'var(--festival-blue)', description: '雪と氷の芸術が織りなす北海道の冬の一大イベントです。' },
  7: { name: '熊本火の国まつり', color: 'var(--festival-red)', description: '火の国熊本らしい情熱的な踊りと炎のパフォーマンスが特徴的な祭りです。' },
  8: { name: '名古屋まつり', color: 'var(--festival-green)', description: '豪華絢爛な山車と共に歴史ある武将行列が名古屋の街を練り歩きます。' },
  9: { name: '仙台七夕まつり', color: 'var(--festival-pink)', description: '色とりどりの七夕飾りが商店街を彩る、東北三大祭りのひとつです。' },
  10: { name: '関西万博プレ祭', color: 'var(--festival-yellow)', description: '未来への夢と希望を込めた新時代のお祭りです。' },
};

export function GoshuinPage({ stampId, onBack, onStampCollected, isCollected }: GoshuinPageProps) {
  const stamp = stampId ? stampData[stampId] : null;

  const handleQRScan = () => {
    if (stampId && !isCollected) {
      onStampCollected(stampId);
    }
  };

  if (!stamp) {
    return (
      <div className="text-center py-8">
        <p className="text-black">御朱印情報が見つかりません</p>
      </div>
    );
  }

  return (
    <div className="py-4">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-black mb-2">{stamp.name}</h2>
        <p className="text-sm text-gray-600 px-4">{stamp.description}</p>
      </div>

      <div className="flex justify-center mb-8">
        <div
          className={`w-48 h-48 rounded-full border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden ${
            isCollected ? '' : 'bg-gray-200'
          }`}
          style={{
            backgroundColor: isCollected ? stamp.color : '#e5e7eb'
          }}
        >
          {isCollected ? (
            <img
              src={goshuinImage}
              alt={stamp.name}
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
            <div className="text-center text-gray-500">
              <span className="text-lg font-bold">御朱印</span>
            </div>
          )}
        </div>
      </div>

      {!isCollected && (
        <div className="text-center">
          <button
            onClick={handleQRScan}
            className="bg-[var(--festival-yellow)] border-3 border-black rounded-lg px-8 py-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            <QrCode size={32} className="text-black mx-auto mb-2" />
            <span className="text-lg font-bold text-black">QRコードをスキャン</span>
          </button>
          
          <p className="text-sm text-gray-600 mt-4 px-4">
            お祭り会場でQRコードをスキャンして御朱印を獲得しましょう！
          </p>
        </div>
      )}

      {isCollected && (
        <div className="text-center">
          <p className="text-lg font-bold text-[var(--festival-green)] mb-4">
            ✅ 御朱印を獲得しました！
          </p>
          <p className="text-sm text-gray-600 px-4">
            おめでとうございます！新しいストーリーがアンロックされているかもしれません。
          </p>
        </div>
      )}
    </div>
  );
}