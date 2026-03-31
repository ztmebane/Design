import { Calendar, BookOpen, TrendingUp, UtensilsCrossed, MoreHorizontal } from 'lucide-react';

const TABS = [
  { id: 'today', label: 'Today', icon: Calendar },
  { id: 'program', label: 'Program', icon: BookOpen },
  { id: 'food', label: 'Food', icon: UtensilsCrossed },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'more', label: 'More', icon: MoreHorizontal },
];

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-border bg-bg-card"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {TABS.map(({ id, label, icon: Icon }) => {
        const active = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex flex-1 flex-col items-center justify-center py-2 pt-3 transition-colors duration-150 ${
              active ? 'text-accent' : 'text-text-secondary'
            }`}
            style={{ minHeight: 50 }}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.5} />
            <span className={`mt-1 text-[10px] font-medium ${active ? 'text-accent' : ''}`}>
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
