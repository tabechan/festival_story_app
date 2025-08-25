import React from 'react';
import { Menu, ArrowLeft } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  showBackButton?: boolean;
  onBackClick?: () => void;
}

export function Header({ onMenuClick, showBackButton, onBackClick }: HeaderProps) {
  return (
    <header className="fixed top-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white z-50 border-b-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          {showBackButton ? (
            <button
              onClick={onBackClick}
              className="p-2 bg-[var(--festival-blue)] border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              <ArrowLeft size={20} className="text-black" />
            </button>
          ) : (
            <div className="w-8 h-8 bg-[var(--festival-red)] border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"></div>
          )}
          <h1 className="text-lg font-bold text-black">
            デジタル御朱印帳
          </h1>
        </div>
        
        <button
          onClick={onMenuClick}
          className="p-2 bg-[var(--festival-yellow)] border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
        >
          <Menu size={20} className="text-black" />
        </button>
      </div>
    </header>
  );
}