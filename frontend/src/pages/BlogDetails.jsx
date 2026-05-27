import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { postService, commentService } from '../services';
import { useAuth } from '../hooks/useAuth';
import { LoadingSpinner, Comment } from '../components';
import { getTimeAgo } from '../utils/helpers';

export const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await postService.getPost(id);
      setPost(response.data.post);
      // Check if user liked the post
      if (isAuthenticated) {
        setIsLiked(response.data.post.likes.includes(user?.id));
      }
    } catch (error) {
      console.error('Failed to fetch post:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!commentText.trim()) {
      return;
    }

    try {
      setSubmittingComment(true);
      await commentService.addComment(id, { content: commentText });
      setCommentText('');
      fetchPost(); // Refresh post to get new comment
    } catch (error) {
      console.error('Failed to add comment:', error);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await commentService.deleteComment(commentId);
      fetchPost(); // Refresh post
    } catch (error) {
      console.error('Failed to delete comment:', error);
    }
  };

  const handleLikePost = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await postService.likePost(id);
      setIsLiked(!isLiked);
      fetchPost();
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  const handleDeletePost = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postService.deletePost(id);
        navigate('/dashboard');
      } catch (error) {
        console.error('Failed to delete post:', error);
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600">Post not found</p>
      </div>
    );
  }

  const isAuthor = user?.id === post.author?._id;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Post Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="bg-blue-600 text-white px-4 py-2 rounded-full">{post.category}</span>
            {isAuthor && (
              <div className="flex gap-2">
                <Link
                  to={`/edit/${post._id}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Edit
                </Link>
                <button
                  onClick={handleDeletePost}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            )}
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4">{post.title}</h1>

          <div className="flex items-center justify-between border-b border-gray-300 pb-4">
            <div className="flex items-center space-x-3">
              <img
                src={post.author?.profileImage}
                alt={post.author?.username}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-semibold text-gray-800">{post.author?.username}</p>
                <p className="text-sm text-gray-600">{getTimeAgo(post.createdAt)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Post Image */}
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-96 object-cover rounded-lg mb-8"
        />

        {/* Post Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
        </div>

        {/* Post Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Post Actions */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8 flex gap-4">
          <button
            onClick={handleLikePost}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
              isLiked
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            ❤️ {post.likesCount || 0} Likes
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-gray-200 text-gray-800 hover:bg-gray-300">
            💬 {post.commentsCount || 0} Comments
          </button>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-2xl font-bold mb-6">Comments</h3>

          {isAuthenticated ? (
            <form onSubmit={handleAddComment} className="mb-8">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add your comment..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                rows="4"
              />
              <button
                type="submit"
                disabled={submittingComment || !commentText.trim()}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {submittingComment ? 'Submitting...' : 'Post Comment'}
              </button>
            </form>
          ) : (
            <div className="mb-8 p-4 bg-blue-100 border border-blue-300 rounded-lg">
              <p className="text-blue-800">
                Please <Link to="/login" className="font-semibold underline">login</Link> to comment on this post.
              </p>
            </div>
          )}

          <div>
            {post.comments && post.comments.length > 0 ? (
              post.comments.map((comment) => (
                <Comment
                  key={comment._id}
                  comment={comment}
                  onDelete={() => handleDeleteComment(comment._id)}
                />
              ))
            ) : (
              <p className="text-gray-600">No comments yet. Be the first to comment!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
