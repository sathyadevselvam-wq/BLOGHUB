const Comment = require('../models/Comment');
const Post = require('../models/Post');
const { sanitizeInput } = require('../utils/validators');

// @desc    Add comment to post
// @route   POST /api/comments/:postId
// @access  Private
exports.addComment = async (req, res, next) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Please provide comment content' });
    }

    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = await Comment.create({
      content: sanitizeInput(content),
      user: req.userId,
      post: req.params.postId
    });

    // Add comment to post
    await Post.findByIdAndUpdate(
      req.params.postId,
      {
        $push: { comments: comment._id },
        $inc: { commentsCount: 1 }
      }
    );

    await comment.populate('user', 'username profileImage');

    res.status(201).json({
      success: true,
      comment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete comment
// @route   DELETE /api/comments/:id
// @access  Private
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.user.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    await Comment.findByIdAndDelete(req.params.id);

    // Remove comment from post
    await Post.findByIdAndUpdate(
      comment.post,
      {
        $pull: { comments: req.params.id },
        $inc: { commentsCount: -1 }
      }
    );

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like/Unlike comment
// @route   POST /api/comments/:id/like
// @access  Private
exports.likeComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    const likeIndex = comment.likes.indexOf(req.userId);

    if (likeIndex > -1) {
      comment.likes.splice(likeIndex, 1);
      comment.likesCount--;
    } else {
      comment.likes.push(req.userId);
      comment.likesCount++;
    }

    await comment.save();

    res.status(200).json({
      success: true,
      comment
    });
  } catch (error) {
    next(error);
  }
};
