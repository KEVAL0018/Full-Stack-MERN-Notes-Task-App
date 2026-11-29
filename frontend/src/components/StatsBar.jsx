import React from 'react';
import { StickyNote, Star, Archive, Clock } from 'lucide-react';

const StatsBar = ({ stats, recentlyUpdatedCount }) => {
  const cards = [
    {
      title: 'Total Notes',
      value: stats?.totalNotes ?? 0,
      description: 'Active workspaces',
      icon: <StickyNote className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      bg: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-900/50',
    },
    {
      title: 'Favorite Notes',
      value: stats?.favoriteNotes ?? 0,
      description: 'Starred for quick access',
      icon: <Star className="w-5 h-5 text-amber-500" />,
      bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/50',
    },
    {
      title: 'Archived Notes',
      value: stats?.archivedNotes ?? 0,
      description: 'Stored in archive vault',
      icon: <Archive className="w-5 h-5 text-blue-500" />,
      bg: 'bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-900/50',
    },
    {
      title: 'Recently Updated',
      value: recentlyUpdatedCount ?? 0,
      description: 'Modified recently',
      icon: <Clock className="w-5 h-5 text-emerald-500" />,
      bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/50',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`p-4 rounded-2xl border transition-all hover:shadow-md ${card.bg}`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {card.title}
            </span>
            <div className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-xs">
              {card.icon}
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
            {card.value}
          </p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
            {card.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
