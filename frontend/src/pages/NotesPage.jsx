import React, { useState, useEffect, useCallback } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import FilterBar from '../components/FilterBar';
import NoteCard from '../components/NoteCard';
import EmptyState from '../components/EmptyState';
import SkeletonLoader from '../components/SkeletonLoader';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { noteService } from '../services/noteService';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { 
  StickyNote, 
  Star, 
  Archive, 
  Trash2, 
  Plus, 
  Sparkles, 
  RotateCcw 
} from 'lucide-react';

const NotesPage = ({ mode = 'all' }) => {
  const { 
    searchQuery, 
    onOpenEditModal, 
    onOpenCreateModal, 
    triggerRefresh, 
    refreshTrigger, 
    stats 
  } = useOutletContext();

  const [searchParams] = useSearchParams();
  const urlTag = searchParams.get('tag') || '';

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState(urlTag);
  const [activePriority, setActivePriority] = useState('');
  const [activeSort, setActiveSort] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');

  // Modal states
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [emptyTrashModalOpen, setEmptyTrashModalOpen] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState(null);
  const [isPermanentDelete, setIsPermanentDelete] = useState(false);

  const toast = useToast();
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Sync with URL query parameter
  useEffect(() => {
    if (urlTag) {
      setActiveTag(urlTag);
    }
  }, [urlTag]);

  const titles = {
    all: {
      title: 'All Notes',
      description: 'Browse, search, and organize all your workspace notes in one place.',
      icon: <StickyNote className="w-5 h-5 text-indigo-500" />,
    },
    favorites: {
      title: 'Favorite Notes',
      description: 'Your starred and high-priority notes for instant access.',
      icon: <Star className="w-5 h-5 text-amber-500" />,
    },
    archived: {
      title: 'Archived Notes',
      description: 'Preserved notes kept out of active workspace view.',
      icon: <Archive className="w-5 h-5 text-blue-500" />,
    },
    trash: {
      title: 'Trash Bin',
      description: 'Deleted notes stored temporarily. Restore them anytime or empty trash.',
      icon: <Trash2 className="w-5 h-5 text-rose-500" />,
    },
  };

  const currentConfig = titles[mode] || titles.all;

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        filter: mode,
        sort: activeSort,
      };
      if (activeTag) params.tag = activeTag;
      if (activePriority) params.priority = activePriority;
      if (debouncedSearch) params.search = debouncedSearch;

      const res = await noteService.getNotes(params);
      if (res.success) {
        setNotes(res.notes);
      }
    } catch (err) {
      toast.error('Failed to load notes. Please refresh.');
    } finally {
      setLoading(false);
    }
  }, [mode, activeTag, activePriority, activeSort, debouncedSearch, toast]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes, refreshTrigger]);

  const handleToggleFavorite = async (id) => {
    try {
      const res = await noteService.toggleFavorite(id);
      if (res.success) {
        toast.info(res.message);
        triggerRefresh();
        fetchNotes();
      }
    } catch (err) {
      toast.error('Failed to toggle favorite.');
    }
  };

  const handleTogglePin = async (id) => {
    try {
      const res = await noteService.togglePin(id);
      if (res.success) {
        toast.info(res.message);
        triggerRefresh();
        fetchNotes();
      }
    } catch (err) {
      toast.error('Failed to toggle pin.');
    }
  };

  const handleToggleArchive = async (id) => {
    try {
      const res = await noteService.toggleArchive(id);
      if (res.success) {
        toast.info(res.message);
        triggerRefresh();
        fetchNotes();
      }
    } catch (err) {
      toast.error('Failed to archive note.');
    }
  };

  const handleRestoreNote = async (id) => {
    try {
      const res = await noteService.restoreNote(id);
      if (res.success) {
        toast.success('Note restored to active workspace.');
        triggerRefresh();
        fetchNotes();
      }
    } catch (err) {
      toast.error('Failed to restore note.');
    }
  };

  const handleOpenDelete = (id, permanent = false) => {
    setNoteToDelete(id);
    setIsPermanentDelete(permanent);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!noteToDelete) return;
    try {
      if (isPermanentDelete) {
        const res = await noteService.permanentDeleteNote(noteToDelete);
        if (res.success) {
          toast.success('Note permanently deleted from database.');
        }
      } else {
        const res = await noteService.deleteNote(noteToDelete);
        if (res.success) {
          toast.info('Note moved to trash.');
        }
      }
      setDeleteModalOpen(false);
      setNoteToDelete(null);
      triggerRefresh();
      fetchNotes();
    } catch (err) {
      toast.error('Deletion failed. Please try again.');
    }
  };

  const handleEmptyTrash = async () => {
    try {
      const res = await noteService.emptyTrash();
      if (res.success) {
        toast.success(res.message);
        setEmptyTrashModalOpen(false);
        triggerRefresh();
        fetchNotes();
      }
    } catch (err) {
      toast.error('Failed to empty trash.');
    }
  };

  const isFiltered = Boolean(activeTag || activePriority || activeSort !== 'newest' || debouncedSearch);

  const handleClearFilters = () => {
    setActiveTag('');
    setActivePriority('');
    setActiveSort('newest');
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <span>{currentConfig.title}</span>
            {currentConfig.icon}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {currentConfig.description}
          </p>
        </div>

        {/* Action button */}
        {mode === 'trash' ? (
          notes.length > 0 && (
            <button
              onClick={() => setEmptyTrashModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 rounded-xl border border-rose-200 dark:border-rose-900/50 transition-colors shrink-0"
            >
              <Trash2 className="w-4 h-4" />
              <span>Empty Trash</span>
            </button>
          )
        ) : (
          <button
            onClick={onOpenCreateModal}
            className="flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-500/20 active:scale-95 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create Note</span>
          </button>
        )}
      </div>

      {/* Filter and View Controls */}
      <FilterBar
        activeTag={activeTag}
        onTagChange={setActiveTag}
        activePriority={activePriority}
        onPriorityChange={setActivePriority}
        activeSort={activeSort}
        onSortChange={setActiveSort}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        availableTags={stats?.tags || []}
        onClearFilters={handleClearFilters}
        isFiltered={isFiltered}
      />

      {/* Note Cards Content */}
      {loading ? (
        <SkeletonLoader count={6} viewMode={viewMode} />
      ) : notes.length === 0 ? (
        <EmptyState
          type={isFiltered ? 'search' : mode}
          onAction={isFiltered ? handleClearFilters : mode === 'all' ? onOpenCreateModal : null}
          actionLabel={isFiltered ? 'Reset Filters' : mode === 'all' ? '+ Create new note' : null}
        />
      ) : (
        <div
          className={
            viewMode === 'list'
              ? 'space-y-3'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
          }
        >
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onEdit={onOpenEditModal}
              onToggleFavorite={handleToggleFavorite}
              onTogglePin={handleTogglePin}
              onToggleArchive={handleToggleArchive}
              onDelete={(id) => handleOpenDelete(id, false)}
              onRestore={handleRestoreNote}
              onPermanentDelete={(id) => handleOpenDelete(id, true)}
              isTrashView={mode === 'trash'}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}

      {/* Delete / Permanent Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setNoteToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title={isPermanentDelete ? 'Permanently Delete Note?' : 'Move note to Trash?'}
        message={
          isPermanentDelete
            ? 'This note will be permanently purged from the MongoDB database. This action cannot be undone.'
            : 'This note will be moved to your Trash folder. You can restore it anytime.'
        }
        isPermanent={isPermanentDelete}
      />

      {/* Empty Trash Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={emptyTrashModalOpen}
        onClose={() => setEmptyTrashModalOpen(false)}
        onConfirm={handleEmptyTrash}
        title="Empty Entire Trash?"
        message="All notes in the trash will be permanently deleted from MongoDB. This action is irreversible."
        isPermanent={true}
      />
    </div>
  );
};

export default NotesPage;
