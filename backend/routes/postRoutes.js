const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { protect } = require('../middleware/auth');

router.get('/', postController.getPosts);
router.get('/:id', postController.getPost);
router.post('/', protect, postController.createPost);
router.put('/:id', protect, postController.updatePost);
router.delete('/:id', protect, postController.deletePost);
router.post('/:id/like', protect, postController.likePost);
router.post('/:id/bookmark', protect, postController.bookmarkPost);

module.exports = router;
