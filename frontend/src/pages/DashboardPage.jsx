import React, { useState, useEffect, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import StatsBar from '../components/StatsBar';
import FilterBar from '../components/FilterBar';
import NoteCard from '../components/NoteCard';
import EmptyState from '../components/EmptyState';
import SkeletonLoader from '../components/SkeletonLoader';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { noteService } from '../services/noteService';
import { useToast } from '../context/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { Pin, Clock, Sparkles } from 'lucide-react';

const DashboardPage = () => {
  const { 
    searchQuery, 
    onOpenEditModal, 
    onOpenCreateModal, 
    triggerRefresh, 
    refreshTrigger, 
    stats 
  } = useOutletContext();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState('');
  const [activePriority, setActivePriority] = useState('');
  const [activeSort, setActiveSort] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');

  // Deletion modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState(null);

  const toast = useToast();
  const debouncedSearch = useDebounce(searchQuery, 300);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        filter: 'all',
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
  }, [activeTag, activePriority, activeSort, debouncedSearch, toast]);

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

  const handleConfirmMoveToTrash = async () => {
    if (!noteToDelete) return;
    try {
      const res = await noteService.deleteNote(noteToDelete);
      if (res.success) {
        toast.info('Note moved to trash.');
        setDeleteModalOpen(false);
        setNoteToDelete(null);
        triggerRefresh();
        fetchNotes();
      }
    } catch (err) {
      toast.error('Failed to move note to trash.');
    }
  };

  const isFiltered = Boolean(activeTag || activePriority || activeSort !== 'newest' || debouncedSearch);

  const handleClearFilters = () => {
    setActiveTag('');
    setActivePriority('');
    setActiveSort('newest');
  };

  // Group notes into pinned and other notes
  const pinnedNotes = notes.filter((n) => n.isPinned);
  const otherNotes = notes.filter((n) => !n.isPinned);

  return (
    <div className="space-y-6">
      {/* Top Welcome & Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <span>Workspace Overview</span>
            <Sparkles className="w-5 h-5 text-indigo-500" />
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Your live workspace analytics, pinned priorities, and recently created notes.
          </p>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <StatsBar
        stats={stats}
        recentlyUpdatedCount={notes.filter((n) => {
          const diffDays = (Date.now() - new Date(n.updatedAt).getTime()) / (1000 * 3600 * 24);
          return diffDays <= 7;
        }).length}
      />

      {/* Controls & Filter Bar */}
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

      {/* Loading State */}
      {loading ? (
        <SkeletonLoader count={6} viewMode={viewMode} />
      ) : notes.length === 0 ? (
        <EmptyState
          type={isFiltered ? 'search' : 'all'}
          onAction={isFiltered ? handleClearFilters : onOpenCreateModal}
          actionLabel={isFiltered ? 'Reset Filters' : '+ Create your first note'}
        />
      ) : (
        <div className="space-y-8">
          {/* Pinned Notes Section */}
          {pinnedNotes.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <Pin className="w-4 h-4 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400" />
                <h2 className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Pinned Notes ({pinnedNotes.length})
                </h2>
              </div>

              <div
                className={
                  viewMode === 'list'
                    ? 'space-y-3'
                    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                }
              >
                {pinnedNotes.map((note) => (
                  <NoteCard
                    key={note._id}
                    note={note}
                    onEdit={onOpenEditModal}
                    onToggleFavorite={handleToggleFavorite}
                    onTogglePin={handleTogglePin}
                    onToggleArchive={handleToggleArchive}
                    onDelete={(id) => {
                      setNoteToDelete(id);
                      setDeleteModalOpen(true);
                    }}
                    viewMode={viewMode}
                  />
                ))}
              </div>
            </section>
          )}

          {/* All / Other Notes Section */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              <h2 className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                {pinnedNotes.length > 0 ? `Other Notes (${otherNotes.length})` : `All Notes (${notes.length})`}
              </h2>
            </div>

            <div
              className={
                viewMode === 'list'
                  ? 'space-y-3'
                  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
              }
            >
              {(pinnedNotes.length > 0 ? otherNotes : notes).map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onEdit={onOpenEditModal}
                  onToggleFavorite={handleToggleFavorite}
                  onTogglePin={handleTogglePin}
                  onToggleArchive={handleToggleArchive}
                  onDelete={(id) => {
                    setNoteToDelete(id);
                    setDeleteModalOpen(true);
                  }}
                  viewMode={viewMode}
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Delete / Move to Trash Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setNoteToDelete(null);
        }}
        onConfirm={handleConfirmMoveToTrash}
        title="Move note to Trash?"
        message="This note will be moved to your Trash folder. You can easily restore it at any time."
        isPermanent={false}
      />
    </div>
  );
};

export default DashboardPage;
