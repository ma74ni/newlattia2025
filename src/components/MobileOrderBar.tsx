"use client";

import { MessageCircle } from 'lucide-react';

const MobileOrderBar = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-black/10 bg-white px-4 pt-3 shadow-[0_-8px_20px_rgba(36,28,34,0.08)] md:hidden pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <div className="text-xs text-inkSoft">
        <p className="font-semibold text-primary">2 locales en Quito</p>
        <p>Quito · Sangolquí</p>
      </div>
      <a
        href="https://wa.me/593983766954"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-candy shrink-0 gap-2 px-5 py-2.5 text-sm"
      >
        <MessageCircle className="w-4 h-4" />
        Pedir por WhatsApp
      </a>
    </div>
  );
};

export default MobileOrderBar;
