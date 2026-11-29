import React, { useState, useEffect, useCallback } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import NoteEditorModal from '../components/NoteEditorModal';
import { noteService } from '../services/noteService';
import { useToast } from '../context/ToastContext';

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const toast = useToast();
  const location = useLocation();

  // Load dashboard statistics
  const fetchStats = useCallback(async () => {
    try {
      const res = await noteService.getStats();
      if (res.success) {
        setStats(res.stats);
      }
    } catch (err) {
      console.warn('Could not refresh stats:', err.message);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats, refreshTrigger, location.pathname]);

  const handleOpenCreateModal = () => {
    setEditingNote(null);
    setEditorOpen(true);
  };

  const handleOpenEditModal = (note) => {
    setEditingNote(note);
    setEditorOpen(true);
  };

  const handleSaveNote = async (noteData) => {
    setIsSaving(true);
    try {
      if (noteData._id) {
        // Update existing note
        const res = await noteService.updateNote(noteData._id, noteData);
        if (res.success) {
          toast.success('Note updated successfully!');
        }
      } else {
        // Create new note
        const res = await noteService.createNote(noteData);
        if (res.success) {
          toast.success('New note created successfully!');
        }
      }
      setEditorOpen(false);
      setEditingNote(null);
      setRefreshTrigger((prev) => prev + 1);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save note. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex transition-colors">
      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpenCreateModal={handleOpenCreateModal}
        stats={stats}
      />

      {/* Main App Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          onOpenSidebar={() => setSidebarOpen(true)}
          onOpenCreateModal={handleOpenCreateModal}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Dynamic Route Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet
            context={{
              searchQuery,
              onOpenEditModal: handleOpenEditModal,
              onOpenCreateModal: handleOpenCreateModal,
              triggerRefresh: () => setRefreshTrigger((prev) => prev + 1),
              refreshTrigger,
              stats,
            }}
          />
        </main>
      </div>

      {/* Global Note Create / Edit Modal */}
      <NoteEditorModal
        isOpen={editorOpen}
        onClose={() => {
          setEditorOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
        initialNote={editingNote}
        isSaving={isSaving}
      />
    </div>
  );
};

export default AppLayout;
