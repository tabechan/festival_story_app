import React from 'react';
import { Lock } from 'lucide-react';
import storyImage1 from 'figma:asset/de41550d5b1253264ef9d54437351e1199146043.png';
import storyImage2 from 'figma:asset/96441942305953ead27e1e191296459ff9455bee.png';
import storyImage3 from 'figma:asset/3f166027bb0d223a33a2e05de0f7b5e323dcab77.png';

interface StoryChaptersProps {
  unlockedChapters: number;
  onStoryClick: (storyId: number) => void;
}

const stories = [
  { id: 1, title: '再会の太鼓', subtitle: '青森ねぶた祭', description: 'ねぶたの灯りに照らされる夏の夜、現代の少女は巨大な武者灯籠の前で迷い込んだ。' },
  { id: 2, title: '光の狐火', subtitle: '京都祇園祭', description: '祇園囃子が響く中、山鉾の下でブレーメンの音楽隊の動物たちが現れる。' },
  { id: 3, title: '風の舞姫', subtitle: '秋田竿燈まつり', description: '無数の提灯が風に揺れる竿燈の下で、シンデレラが舞を舞う。' },
  { id: 4, title: '炎の花火と兄妹', subtitle: '長岡まつり', description: '長岡の大花火の夜、空に浮かぶ光の輪からヘンゼルとグレーテルが現れる。' },
  { id: 5, title: '海鳴りの巨人', subtitle: '徳島阿波おどり', description: '「踊る阿呆」に混じって現れるのは眠れる森の美女を守る巨人の影。' },
  { id: 6, title: '雪灯りの約束', subtitle: '札幌雪まつり', description: '雪像の中から姿を現すのは白雪姫。氷の林檎を手にした彼女は凍りついた記憶を解き放つ。' },
  { id: 7, title: '炎舞の狼', subtitle: '熊本火の国まつり', description: '火の国の踊りが最高潮に達した時、赤ずきんの前に再び狼が現れる。' },
  { id: 8, title: '龍神の渡御', subtitle: '名古屋まつり', description: '山車から現れるのは龍神を従えたラプンツェル。彼女の髪は金色に輝く。' },
  { id: 9, title: '星降る再生', subtitle: '仙台七夕まつり', description: '短冊に願いを書き込む夜、星空からグリムの語り手が降り立つ。' },
  { id: 10, title: '未来への大舞台', subtitle: '関西万博プレ祭', description: 'すべての祭りをめぐり、集められた御朱印が一つの光輪となる。' },
];

export function StoryChapters({ unlockedChapters, onStoryClick }: StoryChaptersProps) {
  const getStoryBackground = (storyId: number) => {
    switch (storyId) {
      case 1:
        return storyImage1;
      case 2:
        return storyImage2;
      case 3:
        return storyImage3;
      default:
        return storyImage1; // 第4話以降は第一話の画像を仮で使用
    }
  };

  return (
    <section className="mb-8">
      <h2 className="text-lg font-bold mb-6 text-black">グリムコネクト ストーリー</h2>
      
      <div className="space-y-4">
        {stories.map((story) => {
          const isUnlocked = story.id <= unlockedChapters;
          const backgroundImage = getStoryBackground(story.id);
          
          return (
            <button
              key={story.id}
              onClick={() => isUnlocked && onStoryClick(story.id)}
              disabled={!isUnlocked}
              className={`w-full min-h-[140px] border-3 border-black rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all text-left relative overflow-hidden ${
                isUnlocked
                  ? 'active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px]'
                  : 'cursor-not-allowed'
              }`}
              style={{
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              {/* 背景オーバーレイ */}
              {isUnlocked ? (
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
              ) : (
                <div className="absolute inset-0 bg-gray-500/80 backdrop-blur-[1px]" />
              )}
              
              {/* 話数・タイトルラベル */}
              <div className="absolute top-3 left-3 z-20">
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border-2 ${
                  isUnlocked 
                    ? 'bg-white/95 border-white text-black shadow-lg'
                    : 'bg-gray-400/90 border-gray-400 text-gray-700'
                }`}>
                  <span className="text-xs font-bold">
                    第{story.id}話
                  </span>
                  <span className="text-xs">•</span>
                  <span className="text-xs font-bold">
                    {story.title}
                  </span>
                </div>
              </div>
              
              {/* 未解放ロックアイコン */}
              {!isUnlocked && (
                <div className="absolute top-3 right-3 z-20">
                  <div className="bg-gray-400/90 border-2 border-gray-400 rounded-full p-2">
                    <Lock size={16} className="text-gray-700" />
                  </div>
                </div>
              )}
              
              {/* コンテンツ */}
              <div className="relative z-10 p-4 pt-16 h-full flex flex-col justify-end">
                <p className={`text-sm font-bold mb-2 ${
                  isUnlocked ? 'text-yellow-200 drop-shadow-lg' : 'text-gray-300'
                }`}>
                  — {story.subtitle} —
                </p>
                
                <p className={`text-sm ${
                  isUnlocked 
                    ? 'text-white/90 drop-shadow-md' 
                    : 'text-gray-400'
                }`}>
                  {story.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}