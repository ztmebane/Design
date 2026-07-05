import { Calendar, BookOpen, TrendingUp, UtensilsCrossed, MoreHorizontal } from 'lucide-react';

const TABS = [
  { id: 'today', label: 'TODAY', icon: Calendar },
  { id: 'program', label: 'PROGRAM', icon: BookOpen },
  { id: 'food', label: 'FOOD', icon: UtensilsCrossed },
  { id: 'progress', label: 'PROGRESS', icon: TrendingUp },
  { id: 'more', label: 'MORE', icon: MoreHorizontal },
];

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        background: 'rgba(13, 17, 23, 0.92)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        minHeight: 56,
      }}
    >
      {TABS.map(({ id, label, icon: Icon }) => {
        const active = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className="flex flex-1 flex-col items-center justify-center pt-2 pb-1 transition-colors duration-150"
          >
            <div className="relative">
              <Icon
                size={22}
                strokeWidth={active ? 2.5 : 1.5}
                style={{ color: active ? '#E8A838' : '#555568' }}
              />
              {active && (
                <div
                  className="absolute -bottom-1.5 left-1/2 h-1 w-1 rounded-full"
                  style={{
                    transform: 'translateX(-50%)',
                    background: '#E8A838',
                    boxShadow: '0 0 6px #E8A838',
                  }}
                />
              )}
            </div>
            <span
              className="font-display mt-1.5 text-[9px] font-semibold tracking-[0.08em]"
              style={{ color: active ? '#E8A838' : '#555568' }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
