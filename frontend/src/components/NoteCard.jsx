import React from 'react';
import { 
  Pin, 
  Star, 
  Archive, 
  Trash2, 
  RotateCcw, 
  Edit3, 
  CheckSquare, 
  Clock 
} from 'lucide-react';
import { formatRelativeTime } from '../utils/dateFormatter';
import { NOTE_COLORS, PRIORITIES } from '../utils/constants';

const NoteCard = ({
  note,
  onEdit,
  onToggleFavorite,
  onTogglePin,
  onToggleArchive,
  onDelete,
  onRestore,
  onPermanentDelete,
  isTrashView = false,
  viewMode = 'grid',
}) => {
  // Find color styling
  const colorObj = NOTE_COLORS.find((c) => c.bg === note.color) || NOTE_COLORS[0];
  const priorityObj = PRIORITIES.find((p) => p.id === note.priority) || PRIORITIES[1];

  const customStyle = {
    backgroundColor: colorObj.id !== 'default' ? note.color : undefined,
  };

  if (viewMode === 'list') {
    return (
      <div
        style={customStyle}
        className={`group p-4 rounded-2xl border transition-all hover:shadow-md ${
          colorObj.id === 'default'
            ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            : 'border-black/5 dark:border-white/10 dark:text-slate-900'
        } flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
      >
        <div className="flex-1 min-w-0" onClick={() => !isTrashView && onEdit(note)}>
          <div className="flex items-center gap-2 mb-1">
            {note.isPinned && (
              <Pin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400 shrink-0" />
            )}
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate cursor-pointer hover:text-indigo-600">
              {note.title}
            </h4>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${priorityObj.badge}`}>
              {priorityObj.label}
            </span>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
            {note.content || 'No content provided'}
          </p>

          {/* Tags */}
          {note.tags && note.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {note.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Right Info & Actions */}
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
            <Clock className="w-3 h-3" />
            <span>{formatRelativeTime(note.updatedAt || note.createdAt)}</span>
          </div>

          <div className="flex items-center gap-1">
            {isTrashView ? (
              <>
                <button
                  onClick={() => onRestore(note._id)}
                  className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-lg transition-colors"
                  title="Restore note"
                  aria-label="Restore note"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onPermanentDelete(note._id)}
                  className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                  title="Delete permanently"
                  aria-label="Delete permanently"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onToggleFavorite(note._id)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    note.isFavorite
                      ? 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30'
                      : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  title={note.isFavorite ? 'Remove favorite' : 'Add to favorites'}
                  aria-label="Favorite note"
                >
                  <Star className={`w-4 h-4 ${note.isFavorite ? 'fill-amber-400' : ''}`} />
                </button>

                <button
                  onClick={() => onTogglePin(note._id)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    note.isPinned
                      ? 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30'
                      : 'text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  title={note.isPinned ? 'Unpin note' : 'Pin note'}
                  aria-label="Pin note"
                >
                  <Pin className={`w-4 h-4 ${note.isPinned ? 'fill-indigo-600 dark:fill-indigo-400' : ''}`} />
                </button>

                <button
                  onClick={() => onToggleArchive(note._id)}
                  className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  title={note.isArchived ? 'Unarchive note' : 'Archive note'}
                  aria-label="Archive note"
                >
                  <Archive className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onEdit(note)}
                  className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  title="Edit note"
                  aria-label="Edit note"
                >
                  <Edit3 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onDelete(note._id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  title="Move to trash"
                  aria-label="Delete note"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Grid Card View
  return (
    <div
      style={customStyle}
      className={`group relative flex flex-col justify-between p-5 rounded-3xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
        colorObj.id === 'default'
          ? 'bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800'
          : 'border-black/5 dark:border-white/10'
      }`}
    >
      {/* Top Bar with Pin & Actions */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            {note.isPinned && (
              <span title="Pinned Note">
                <Pin className="w-4 h-4 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400 shrink-0" />
              </span>
            )}
            <h3
              onClick={() => !isTrashView && onEdit(note)}
              className="text-base font-bold text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer truncate transition-colors"
            >
              {note.title}
            </h3>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {!isTrashView && (
              <>
                <button
                  onClick={() => onTogglePin(note._id)}
                  className={`p-1.5 rounded-lg transition-colors opacity-70 group-hover:opacity-100 ${
                    note.isPinned
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-400 hover:text-indigo-600 hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                  title={note.isPinned ? 'Unpin note' : 'Pin note'}
                  aria-label="Pin note"
                >
                  <Pin className={`w-3.5 h-3.5 ${note.isPinned ? 'fill-indigo-600 dark:fill-indigo-400' : ''}`} />
                </button>

                <button
                  onClick={() => onToggleFavorite(note._id)}
                  className={`p-1.5 rounded-lg transition-colors opacity-70 group-hover:opacity-100 ${
                    note.isFavorite
                      ? 'text-amber-500'
                      : 'text-slate-400 hover:text-amber-500 hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                  title={note.isFavorite ? 'Remove favorite' : 'Add to favorites'}
                  aria-label="Favorite note"
                >
                  <Star className={`w-3.5 h-3.5 ${note.isFavorite ? 'fill-amber-400' : ''}`} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Priority Badge */}
        <div className="mb-3">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${priorityObj.badge}`}>
            Priority: {priorityObj.label}
          </span>
        </div>

        {/* Content Body */}
        <p
          onClick={() => !isTrashView && onEdit(note)}
          className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4 cursor-pointer whitespace-pre-wrap break-words mb-4"
        >
          {note.content || <span className="italic text-slate-400">No content provided</span>}
        </p>

        {/* Tags */}
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {note.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] font-medium px-2.5 py-0.5 rounded-lg bg-black/5 dark:bg-white/10 text-slate-700 dark:text-slate-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Card Footer with Timestamp & Hover Actions */}
      <div className="pt-3 border-t border-slate-100/80 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
        <span className="flex items-center gap-1 text-[11px]">
          <Clock className="w-3 h-3" />
          {formatRelativeTime(note.updatedAt || note.createdAt)}
        </span>

        <div className="flex items-center gap-1">
          {isTrashView ? (
            <>
              <button
                onClick={() => onRestore(note._id)}
                className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-lg transition-colors"
                title="Restore note"
                aria-label="Restore note"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => onPermanentDelete(note._id)}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                title="Permanently delete"
                aria-label="Permanently delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onToggleArchive(note._id)}
                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors"
                title={note.isArchived ? 'Unarchive' : 'Archive'}
                aria-label="Archive note"
              >
                <Archive className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onEdit(note)}
                className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors"
                title="Edit note"
                aria-label="Edit note"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onDelete(note._id)}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors"
                title="Move to trash"
                aria-label="Delete note"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
