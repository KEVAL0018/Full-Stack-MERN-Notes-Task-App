const Note = require('../models/Note');

// @desc    Get user notes with filtering, search, sorting
// @route   GET /api/notes
// @access  Private
const getNotes = async (req, res, next) => {
  try {
    const { filter = 'all', tag, priority, search, sort = 'newest' } = req.query;

    const query = { user: req.user._id };

    // Primary view filter
    switch (filter) {
      case 'favorites':
        query.isDeleted = false;
        query.isFavorite = true;
        break;
      case 'pinned':
        query.isDeleted = false;
        query.isPinned = true;
        query.isArchived = false;
        break;
      case 'archived':
        query.isDeleted = false;
        query.isArchived = true;
        break;
      case 'trash':
        query.isDeleted = true;
        break;
      case 'all':
      default:
        query.isDeleted = false;
        query.isArchived = false;
        break;
    }

    // Tag filter
    if (tag && tag.trim()) {
      query.tags = tag.trim();
    }

    // Priority filter
    if (priority && ['low', 'medium', 'high'].includes(priority)) {
      query.priority = priority;
    }

    // Search filter (title, content, tags)
    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: searchRegex },
        { content: searchRegex },
        { tags: searchRegex },
      ];
    }

    // Sorting
    let sortOptions = {};
    if (filter === 'all' || filter === 'favorites') {
      // Pinned notes bubble to top by default
      sortOptions.isPinned = -1;
    }

    switch (sort) {
      case 'oldest':
        sortOptions.createdAt = 1;
        break;
      case 'updated':
        sortOptions.updatedAt = -1;
        break;
      case 'alphabetical':
        sortOptions.title = 1;
        break;
      case 'newest':
      default:
        sortOptions.createdAt = -1;
        break;
    }

    const notes = await Note.find(query).sort(sortOptions);

    return res.status(200).json({
      success: true,
      count: notes.length,
      notes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/notes/stats
// @access  Private
const getNoteStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [totalNotes, favoriteNotes, archivedNotes, trashNotes, pinnedNotes, recentNotes] =
      await Promise.all([
        Note.countDocuments({ user: userId, isDeleted: false, isArchived: false }),
        Note.countDocuments({ user: userId, isDeleted: false, isFavorite: true }),
        Note.countDocuments({ user: userId, isDeleted: false, isArchived: true }),
        Note.countDocuments({ user: userId, isDeleted: true }),
        Note.countDocuments({ user: userId, isDeleted: false, isPinned: true, isArchived: false }),
        Note.find({ user: userId, isDeleted: false, isArchived: false })
          .sort({ updatedAt: -1 })
          .limit(5),
      ]);

    // Aggregate tags for the user
    const tagAggregation = await Note.aggregate([
      { $match: { user: userId, isDeleted: false, isArchived: false } },
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    const tags = tagAggregation.map((t) => ({ name: t._id, count: t.count }));

    return res.status(200).json({
      success: true,
      stats: {
        totalNotes,
        favoriteNotes,
        archivedNotes,
        trashNotes,
        pinnedNotes,
        tags,
      },
      recentNotes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single note by ID
// @route   GET /api/notes/:id
// @access  Private
const getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or access denied.',
      });
    }

    return res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res, next) => {
  try {
    const {
      title,
      content,
      tags = [],
      color = '#ffffff',
      priority = 'medium',
      isFavorite = false,
      isPinned = false,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Note title is required.',
      });
    }

    // Clean up tags
    const cleanedTags = Array.isArray(tags)
      ? tags.map((t) => String(t).trim()).filter(Boolean)
      : [];

    const note = await Note.create({
      user: req.user._id,
      title: title.trim(),
      content: content || '',
      tags: cleanedTags,
      color: color || '#ffffff',
      priority: ['low', 'medium', 'high'].includes(priority) ? priority : 'medium',
      isFavorite: Boolean(isFavorite),
      isPinned: Boolean(isPinned),
    });

    return res.status(201).json({
      success: true,
      message: 'Note created successfully.',
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or access denied.',
      });
    }

    const { title, content, tags, color, priority, isFavorite, isPinned } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Note title cannot be empty.',
        });
      }
      note.title = title.trim();
    }

    if (content !== undefined) note.content = content;
    if (tags !== undefined) {
      note.tags = Array.isArray(tags)
        ? tags.map((t) => String(t).trim()).filter(Boolean)
        : [];
    }
    if (color !== undefined) note.color = color;
    if (priority !== undefined && ['low', 'medium', 'high'].includes(priority)) {
      note.priority = priority;
    }
    if (isFavorite !== undefined) note.isFavorite = Boolean(isFavorite);
    if (isPinned !== undefined) note.isPinned = Boolean(isPinned);

    const updatedNote = await note.save();

    return res.status(200).json({
      success: true,
      message: 'Note updated successfully.',
      note: updatedNote,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Move note to trash (soft-delete)
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or access denied.',
      });
    }

    note.isDeleted = true;
    await note.save();

    return res.status(200).json({
      success: true,
      message: 'Note moved to trash.',
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle favorite status
// @route   PATCH /api/notes/:id/favorite
// @access  Private
const toggleFavorite = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or access denied.',
      });
    }

    note.isFavorite = !note.isFavorite;
    await note.save();

    return res.status(200).json({
      success: true,
      message: note.isFavorite ? 'Added to favorites.' : 'Removed from favorites.',
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle pin status
// @route   PATCH /api/notes/:id/pin
// @access  Private
const togglePin = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or access denied.',
      });
    }

    note.isPinned = !note.isPinned;
    await note.save();

    return res.status(200).json({
      success: true,
      message: note.isPinned ? 'Note pinned to top.' : 'Note unpinned.',
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle archive status
// @route   PATCH /api/notes/:id/archive
// @access  Private
const toggleArchive = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or access denied.',
      });
    }

    note.isArchived = !note.isArchived;
    // When archiving, unpin to keep dashboard clean
    if (note.isArchived) {
      note.isPinned = false;
    }
    await note.save();

    return res.status(200).json({
      success: true,
      message: note.isArchived ? 'Note archived.' : 'Note unarchived.',
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Restore note from trash or archive
// @route   PATCH /api/notes/:id/restore
// @access  Private
const restoreNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or access denied.',
      });
    }

    note.isDeleted = false;
    note.isArchived = false;
    await note.save();

    return res.status(200).json({
      success: true,
      message: 'Note restored successfully.',
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Permanently delete a note
// @route   DELETE /api/notes/:id/permanent
// @access  Private
const permanentDeleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found or access denied.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Note permanently deleted from database.',
      id: req.params.id,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Empty user trash
// @route   DELETE /api/notes/trash/empty
// @access  Private
const emptyTrash = async (req, res, next) => {
  try {
    const result = await Note.deleteMany({
      user: req.user._id,
      isDeleted: true,
    });

    return res.status(200).json({
      success: true,
      message: `Trash emptied. ${result.deletedCount} notes permanently removed.`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNotes,
  getNoteStats,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  toggleFavorite,
  togglePin,
  toggleArchive,
  restoreNote,
  permanentDeleteNote,
  emptyTrash,
};
