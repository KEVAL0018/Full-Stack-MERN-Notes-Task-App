const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/noteController');
const { protect } = require('../middleware/authMiddleware');

// All note routes require authentication
router.use(protect);

router.route('/')
  .get(getNotes)
  .post(createNote);

router.get('/stats', getNoteStats);
router.delete('/trash/empty', emptyTrash);

router.route('/:id')
  .get(getNoteById)
  .put(updateNote)
  .delete(deleteNote);

router.patch('/:id/favorite', toggleFavorite);
router.patch('/:id/pin', togglePin);
router.patch('/:id/archive', toggleArchive);
router.patch('/:id/restore', restoreNote);
router.delete('/:id/permanent', permanentDeleteNote);

module.exports = router;
