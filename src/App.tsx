import React, { useState } from 'react';
import { Header } from './components/Header';
import { StampCollection } from './components/StampCollection';
import { StoryChapters } from './components/StoryChapters';
import { SponsorBanners } from './components/SponsorBanners';
import { HamburgerMenu } from './components/HamburgerMenu';
import { GoshuinPage } from './components/GoshuinPage';
import { FestivalListPage } from './components/FestivalListPage';
import { StoryPage } from './components/StoryPage';

type Page = 'home' | 'goshuin' | 'festival-list' | 'story';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedStamp, setSelectedStamp] = useState<number | null>(null);
  const [selectedStory, setSelectedStory] = useState<number | null>(null);
  const [collectedStamps, setCollectedStamps] = useState<number[]>([1, 2, 3]);

  const addStamp = (stampId: number) => {
    if (!collectedStamps.includes(stampId)) {
      setCollectedStamps([...collectedStamps, stampId]);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'goshuin':
        return (
          <GoshuinPage
            stampId={selectedStamp}
            onBack={() => setCurrentPage('home')}
            onStampCollected={addStamp}
            isCollected={selectedStamp !== null && collectedStamps.includes(selectedStamp)}
          />
        );
      case 'festival-list':
        return (
          <FestivalListPage
            onBack={() => setCurrentPage('home')}
          />
        );
      case 'story':
        return (
          <StoryPage
            storyId={selectedStory}
            onBack={() => setCurrentPage('home')}
          />
        );
      default:
        return (
          <>
            <StampCollection
              collectedStamps={collectedStamps}
              onStampClick={(stampId) => {
                setSelectedStamp(stampId);
                setCurrentPage('goshuin');
              }}
            />
            <StoryChapters
              unlockedChapters={Math.min(3 + Math.floor(collectedStamps.length / 2), 10)}
              onStoryClick={(storyId) => {
                setSelectedStory(storyId);
                setCurrentPage('story');
              }}
            />
            <SponsorBanners />
          </>
        );
    }
  };

  return (
    <div 
      className="min-h-screen relative overflow-hidden bg-white"
      style={{
        '--festival-red': '#FF6B6B',
        '--festival-yellow': '#FFD93D',
        '--festival-green': '#6BCB77',
        '--festival-blue': '#4D96FF',
        '--festival-pink': '#FFB6C1'
      } as React.CSSProperties}
    >
      <div className="max-w-md mx-auto min-h-screen relative">
        <Header
          onMenuClick={() => setIsMenuOpen(true)}
          showBackButton={currentPage !== 'home'}
          onBackClick={() => setCurrentPage('home')}
        />
        
        <main 
          className="pt-20 pb-4 px-4 relative min-h-[calc(100vh-5rem)]"
          style={{
            background: `
              radial-gradient(ellipse 800px 600px at 120% -10%, rgba(255, 182, 193, 0.35) 0%, transparent 60%),
              radial-gradient(ellipse 600px 800px at -20% 50%, rgba(255, 107, 107, 0.28) 0%, transparent 50%),
              radial-gradient(ellipse 900px 400px at 70% 120%, rgba(255, 217, 61, 0.32) 0%, transparent 55%),
              radial-gradient(ellipse 500px 700px at 110% 80%, rgba(107, 203, 119, 0.25) 0%, transparent 45%),
              radial-gradient(ellipse 700px 500px at -10% 20%, rgba(77, 150, 255, 0.30) 0%, transparent 50%),
              radial-gradient(ellipse 1200px 300px at 50% 150%, rgba(255, 182, 193, 0.18) 0%, transparent 40%),
              linear-gradient(45deg, rgba(255, 107, 107, 0.12) 0%, rgba(255, 217, 61, 0.15) 20%, rgba(107, 203, 119, 0.10) 40%, rgba(77, 150, 255, 0.14) 60%, rgba(255, 182, 193, 0.11) 80%, transparent 100%),
              linear-gradient(135deg, rgba(255, 182, 193, 0.20) 0%, transparent 30%, rgba(255, 217, 61, 0.18) 50%, transparent 70%, rgba(107, 203, 119, 0.16) 100%),
              #ffffff
            `
          }}
        >
          {/* 微細なテクスチャオーバーレイ */}
          <div 
            className="absolute inset-0 w-full h-full opacity-60 pointer-events-none"
            style={{
              background: `
                radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.9) 1px, transparent 1px),
                radial-gradient(circle at 75% 75%, rgba(0, 0, 0, 0.08) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px, 80px 80px'
            }}
          />
          <div className="relative z-10">
            {renderPage()}
          </div>
        </main>

        <HamburgerMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onNavigate={(page) => {
            setCurrentPage(page);
            setIsMenuOpen(false);
          }}
        />
      </div>
    </div>
  );
}