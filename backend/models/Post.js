const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
      maxlength: [200, 'Title cannot be more than 200 characters']
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [500, 'Description cannot be more than 500 characters']
    },
    content: {
      type: String,
      required: [true, 'Please provide content']
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/600x400'
    },
    category: {
      type: String,
      enum: ['Technology', 'Lifestyle', 'Business', 'Travel', 'Food', 'Health', 'Education', 'Entertainment', 'Other'],
      default: 'Other'
    },
    tags: [
      {
        type: String,
        trim: true
      }
    ],
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment'
      }
    ],
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],
    likesCount: {
      type: Number,
      default: 0
    },
    commentsCount: {
      type: Number,
      default: 0
    },
    views: {
      type: Number,
      default: 0
    },
    published: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

// Index for search functionality
postSchema.index({ title: 'text', description: 'text', content: 'text' });

module.exports = mongoose.model('Post', postSchema);
