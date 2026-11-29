import React from 'react';
import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { DEFAULT_TAGS, PRIORITIES } from '../utils/constants';

const FilterBar = ({
  activeTag,
  onTagChange,
  activePriority,
  onPriorityChange,
  activeSort,
  onSortChange,
  viewMode,
  onViewModeChange,
  availableTags = [],
  onClearFilters,
  isFiltered,
}) => {
  // Combine default tags with user-created tags
  const combinedTags = Array.from(
    new Set([...DEFAULT_TAGS.map((t) => t.name), ...availableTags.map((t) => t.name)])
  );

  return (
    <div className="bg-white dark:bg-slate-900 p-3 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs mb-6 space-y-3 transition-colors">
      {/* Top Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-medium mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Filters:</span>
          </div>

          {/* Priority Select */}
          <select
            value={activePriority}
            onChange={(e) => onPriorityChange(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl border border-transparent focus:border-indigo-500 focus:outline-none cursor-pointer"
          >
            <option value="">Priority: All</option>
            {PRIORITIES.map((p) => (
              <option key={p.id} value={p.id}>
                Priority: {p.label}
              </option>
            ))}
          </select>

          {/* Sort Select */}
          <select
            value={activeSort}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl border border-transparent focus:border-indigo-500 focus:outline-none cursor-pointer"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="updated">Sort: Recently Updated</option>
            <option value="alphabetical">Sort: Alphabetical (A-Z)</option>
          </select>

          {/* Clear Filters Button */}
          {isFiltered && (
            <button
              onClick={onClearFilters}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 rounded-xl transition-colors font-medium"
            >
              <X className="w-3 h-3" />
              Clear Filters
            </button>
          )}
        </div>

        {/* View Mode Switcher (Grid vs List) */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => onViewModeChange('grid')}
            className={`p-1.5 rounded-lg text-xs transition-all ${
              viewMode === 'grid'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs font-semibold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            title="Grid view"
            aria-label="Grid view"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-1.5 rounded-lg text-xs transition-all ${
              viewMode === 'list'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs font-semibold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            title="List view"
            aria-label="List view"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tags Scroll Row */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
        <button
          onClick={() => onTagChange('')}
          className={`px-3 py-1 rounded-full whitespace-nowrap transition-all ${
            !activeTag
              ? 'bg-indigo-600 text-white font-medium shadow-xs shadow-indigo-500/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          All Tags
        </button>
        {combinedTags.map((tag) => {
          const isSelected = activeTag === tag;
          return (
            <button
              key={tag}
              onClick={() => onTagChange(isSelected ? '' : tag)}
              className={`px-3 py-1 rounded-full whitespace-nowrap border transition-all ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 font-medium shadow-xs'
                  : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
              }`}
            >
              #{tag}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FilterBar;
