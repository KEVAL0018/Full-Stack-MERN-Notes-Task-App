import React, { useState, useEffect } from 'react';
import { 
  X, 
  Star, 
  Pin, 
  Plus, 
  Palette, 
  Check, 
  Clock, 
  FileText 
} from 'lucide-react';
import { NOTE_COLORS, DEFAULT_TAGS, PRIORITIES } from '../utils/constants';
import { formatFullDateTime } from '../utils/dateFormatter';

const NoteEditorModal = ({ isOpen, onClose, onSave, initialNote = null, isSaving = false }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [color, setColor] = useState('#ffffff');
  const [priority, setPriority] = useState('medium');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title || '');
      setContent(initialNote.content || '');
      setTags(initialNote.tags || []);
      setColor(initialNote.color || '#ffffff');
      setPriority(initialNote.priority || 'medium');
      setIsFavorite(Boolean(initialNote.isFavorite));
      setIsPinned(Boolean(initialNote.isPinned));
    } else {
      // Reset form for fresh note
      setTitle('');
      setContent('');
      setTags([]);
      setColor('#ffffff');
      setPriority('medium');
      setIsFavorite(false);
      setIsPinned(false);
    }
    setErrors({});
    setTagInput('');
  }, [initialNote, isOpen]);

  if (!isOpen) return null;

  const handleAddTag = (newTag) => {
    const trimmed = (newTag || tagInput).trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleKeyDownTag = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrors({ title: 'Please enter a note title' });
      return;
    }

    onSave({
      _id: initialNote?._id,
      title: title.trim(),
      content: content.trim(),
      tags,
      color,
      priority,
      isFavorite,
      isPinned,
    });
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {initialNote ? 'Edit Workspace Note' : 'Create New Note'}
            </span>
            {initialNote?.updatedAt && (
              <span className="text-[11px] text-slate-400 dark:text-slate-500 hidden sm:inline">
                • Last updated {formatFullDateTime(initialNote.updatedAt)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Pin Toggle */}
            <button
              type="button"
              onClick={() => setIsPinned(!isPinned)}
              className={`p-2 rounded-xl transition-colors ${
                isPinned
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={isPinned ? 'Unpin' : 'Pin note to top'}
            >
              <Pin className={`w-4 h-4 ${isPinned ? 'fill-indigo-600 dark:fill-indigo-400' : ''}`} />
            </button>

            {/* Quick Favorite Toggle */}
            <button
              type="button"
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-2 rounded-xl transition-colors ${
                isFavorite
                  ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-500'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={isFavorite ? 'Remove Favorite' : 'Mark as Favorite'}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400' : ''}`} />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-y-auto px-6 py-4 space-y-4">
          {/* Note Title Input */}
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors({});
              }}
              placeholder="Note Title..."
              maxLength={200}
              className="w-full text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 bg-transparent border-0 focus:outline-none focus:ring-0"
              autoFocus
            />
            {errors.title && (
              <p className="text-xs text-rose-500 mt-1">{errors.title}</p>
            )}
          </div>

          {/* Color & Priority Selectors */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-2 border-y border-slate-100 dark:border-slate-800">
            {/* Note Color Palette */}
            <div className="flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-slate-400 mr-1" />
              {NOTE_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setColor(c.bg)}
                  style={{ backgroundColor: c.bg }}
                  className={`w-6 h-6 rounded-full border flex items-center justify-center transition-transform hover:scale-110 ${
                    color === c.bg
                      ? 'border-indigo-600 ring-2 ring-indigo-500/30 scale-110'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                  title={c.name}
                >
                  {color === c.bg && <Check className="w-3 h-3 text-slate-800" />}
                </button>
              ))}
            </div>

            {/* Priority Selector */}
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-400 font-medium">Priority:</span>
              {PRIORITIES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPriority(p.id)}
                  className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition-all ${
                    priority === p.id
                      ? `${p.badge} ring-1 ring-current`
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-transparent hover:border-slate-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Note Content Textarea */}
          <div className="flex-1 min-h-[160px]">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start typing your thoughts, checklists, ideas, notes..."
              className="w-full h-full min-h-[160px] resize-none text-sm leading-relaxed text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 bg-transparent border-0 focus:outline-none focus:ring-0"
            />
          </div>

          {/* Tags Section */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">
                Tags & Categories:
              </span>
              <span className="text-slate-400">
                {wordCount} words • {charCount} characters
              </span>
            </div>

            {/* Assigned Tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-rose-500 transition-colors ml-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}

              {/* Add custom tag input */}
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleKeyDownTag}
                  placeholder="Add custom tag..."
                  className="px-2.5 py-1 text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg border border-transparent focus:border-indigo-500 focus:outline-none"
                />
                {tagInput && (
                  <button
                    type="button"
                    onClick={() => handleAddTag()}
                    className="p-1 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Default Tag Suggestions */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              <span className="text-[11px] text-slate-400 shrink-0">Quick add:</span>
              {DEFAULT_TAGS.map((dt) => {
                if (tags.includes(dt.name)) return null;
                return (
                  <button
                    key={dt.name}
                    type="button"
                    onClick={() => handleAddTag(dt.name)}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                  >
                    +{dt.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="px-5 py-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-xl shadow-md shadow-indigo-500/20 active:scale-95 transition-all disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : initialNote ? 'Update Note' : 'Save Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteEditorModal;
