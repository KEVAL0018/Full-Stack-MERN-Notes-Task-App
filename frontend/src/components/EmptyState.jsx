import React from 'react';
import { 
  FileQuestion, 
  Star, 
  Archive, 
  Trash2, 
  SearchX, 
  Plus, 
  Sparkles 
} from 'lucide-react';

const icons = {
  all: <FileQuestion className="w-12 h-12 text-indigo-400 stroke-1" />,
  favorites: <Star className="w-12 h-12 text-amber-400 stroke-1" />,
  archived: <Archive className="w-12 h-12 text-blue-400 stroke-1" />,
  trash: <Trash2 className="w-12 h-12 text-rose-400 stroke-1" />,
  search: <SearchX className="w-12 h-12 text-slate-400 stroke-1" />,
};

const EmptyState = ({ type = 'all', onAction, actionLabel, title, description }) => {
  const defaults = {
    all: {
      title: 'No notes yet',
      description: 'Capture your thoughts, ideas, tasks, and inspirations in one clean workspace.',
      actionLabel: 'Create your first note',
    },
    favorites: {
      title: 'No favorite notes',
      description: 'Star your most critical notes to quickly access them here at any time.',
      actionLabel: 'Explore all notes',
    },
    archived: {
      title: 'Archive is empty',
      description: 'Completed or reference notes you archive will be neatly preserved here.',
      actionLabel: null,
    },
    trash: {
      title: 'Trash is empty',
      description: 'Deleted notes stay here temporarily until restored or permanently purged.',
      actionLabel: null,
    },
    search: {
      title: 'No matching notes found',
      description: 'Try adjusting your search query, clearing filters, or checking for typos.',
      actionLabel: 'Clear filters',
    },
  };

  const config = defaults[type] || defaults.all;

  return (
    <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 my-6">
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 mb-4 shadow-xs">
        {icons[type] || icons.all}
      </div>
      <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">
        {title || config.title}
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-5">
        {description || config.description}
      </p>

      {(actionLabel || config.actionLabel) && onAction && (
        <button
          onClick={onAction}
          className="flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl shadow-sm shadow-indigo-500/20 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>{actionLabel || config.actionLabel}</span>
        </button>
      )}
    </div>
  );
};

export default EmptyState;
