import React from 'react';
import { X, List, Settings, FileText } from 'lucide-react';

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

export function HamburgerMenu({ isOpen, onClose, onNavigate }: HamburgerMenuProps) {
  if (!isOpen) return null;

  const menuItems = [
    { id: 'festival-list', label: '全国の対象お祭り一覧', icon: List },
    { id: 'settings', label: '設定', icon: Settings },
    { id: 'privacy', label: '利用規約とプライバシーポリシー', icon: FileText },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50">
      <div className="fixed right-0 top-0 h-full w-80 bg-white border-l-4 border-black shadow-[-4px_0px_0px_0px_rgba(0,0,0,1)]">
        <div className="p-4 border-b-3 border-black">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-black">メニュー</h3>
            <button
              onClick={onClose}
              className="p-2 bg-[var(--festival-red)] border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              <X size={16} className="text-black" />
            </button>
          </div>
        </div>

        <nav className="p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="w-full p-4 mb-3 bg-[var(--festival-green)] border-3 border-black rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] transition-all flex items-center gap-3"
              >
                <Icon size={20} className="text-black" />
                <span className="text-black font-bold text-left text-sm">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}