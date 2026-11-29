import React from 'react';

const SkeletonLoader = ({ count = 6, viewMode = 'grid' }) => {
  const items = Array.from({ length: count });

  if (viewMode === 'list') {
    return (
      <div className="space-y-3">
        {items.map((_, i) => (
          <div
            key={i}
            className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse flex items-center justify-between"
          >
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
              <div className="h-3 bg-slate-100 dark:bg-slate-800/60 rounded w-1/2"></div>
            </div>
            <div className="flex gap-2">
              <div className="h-6 w-16 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              <div className="h-6 w-6 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((_, i) => (
        <div
          key={i}
          className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse flex flex-col justify-between h-56"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-2/3"></div>
              <div className="h-5 w-5 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-3 bg-slate-100 dark:bg-slate-800/80 rounded w-full"></div>
              <div className="h-3 bg-slate-100 dark:bg-slate-800/80 rounded w-5/6"></div>
              <div className="h-3 bg-slate-100 dark:bg-slate-800/80 rounded w-4/6"></div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            <div className="h-3 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
