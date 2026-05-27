const Post = require('../models/Post');
const User = require('../models/User');
const { sanitizeInput } = require('../utils/validators');

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
exports.getPosts = async (req, res, next) => {
  try {
    const { category, search, page = 1, limit = 10 } = req.query;

    let filter = { published: true };

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const skip = (page - 1) * limit;

    const posts = await Post.find(filter)
      .populate('author', 'username email profileImage')
      .populate('comments')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Post.countDocuments(filter);

    res.status(200).json({
      success: true,
      posts,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single post
// @route   GET /api/posts/:id
// @access  Public
exports.getPost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    )
      .populate('author', 'username email profileImage bio')
      .populate({
        path: 'comments',
        populate: {
          path: 'user',
          select: 'username profileImage'
        }
      });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.status(200).json({
      success: true,
      post
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create post
// @route   POST /api/posts
// @access  Private
exports.createPost = async (req, res, next) => {
  try {
    const { title, description, content, image, category, tags } = req.body;

    if (!title || !description || !content) {
      return res.status(400).json({ message: 'Please provide title, description and content' });
    }

    const post = await Post.create({
      title: sanitizeInput(title),
      description: sanitizeInput(description),
      content: sanitizeInput(content),
      image: image || 'https://via.placeholder.com/600x400',
      category: category || 'Other',
      tags: tags ? tags.map(tag => sanitizeInput(tag)) : [],
      author: req.userId
    });

    // Add post to user's posts
    await User.findByIdAndUpdate(req.userId, { $push: { posts: post._id } });

    await post.populate('author', 'username email profileImage');

    res.status(201).json({
      success: true,
      post
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update post
// @route   PUT /api/posts/:id
// @access  Private
exports.updatePost = async (req, res, next) => {
  try {
    let post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this post' });
    }

    const { title, description, content, image, category, tags } = req.body;

    post = await Post.findByIdAndUpdate(
      req.params.id,
      {
        title: title ? sanitizeInput(title) : post.title,
        description: description ? sanitizeInput(description) : post.description,
        content: content ? sanitizeInput(content) : post.content,
        image: image || post.image,
        category: category || post.category,
        tags: tags ? tags.map(tag => sanitizeInput(tag)) : post.tags
      },
      { new: true, runValidators: true }
    ).populate('author', 'username email profileImage');

    res.status(200).json({
      success: true,
      post
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete post
// @route   DELETE /api/posts/:id
// @access  Private
exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await Post.findByIdAndDelete(req.params.id);
    await User.findByIdAndUpdate(req.userId, { $pull: { posts: req.params.id } });

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like/Unlike post
// @route   POST /api/posts/:id/like
// @access  Private
exports.likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const likeIndex = post.likes.indexOf(req.userId);

    if (likeIndex > -1) {
      post.likes.splice(likeIndex, 1);
      post.likesCount--;
    } else {
      post.likes.push(req.userId);
      post.likesCount++;
    }

    await post.save();

    res.status(200).json({
      success: true,
      post
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Bookmark post
// @route   POST /api/posts/:id/bookmark
// @access  Private
exports.bookmarkPost = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const bookmarkIndex = user.bookmarks.indexOf(req.params.id);

    if (bookmarkIndex > -1) {
      user.bookmarks.splice(bookmarkIndex, 1);
    } else {
      user.bookmarks.push(req.params.id);
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: bookmarkIndex > -1 ? 'Bookmark removed' : 'Post bookmarked'
    });
  } catch (error) {
    next(error);
  }
};
