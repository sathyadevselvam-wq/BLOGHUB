import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { postService } from '../services';
import { useAuth } from '../hooks/useAuth';
import { PostCard, LoadingSpinner } from '../components';

export const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalViews: 0,
    totalLikes: 0,
    totalComments: 0
  });

  useEffect(() => {
    fetchUserPosts();
  }, []);

  const fetchUserPosts = async () => {
    try {
      setLoading(true);
      // Fetch all posts first, then filter by author
      const response = await postService.getPosts(1, 100);
      const userPosts = response.data.posts.filter(post => post.author._id === user?.id);
      setPosts(userPosts);

      // Calculate stats
      const totalViews = userPosts.reduce((sum, post) => sum + (post.views || 0), 0);
      const totalLikes = userPosts.reduce((sum, post) => sum + (post.likesCount || 0), 0);
      const totalComments = userPosts.reduce((sum, post) => sum + (post.commentsCount || 0), 0);

      setStats({
        totalPosts: userPosts.length,
        totalViews,
        totalLikes,
        totalComments
      });
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postService.deletePost(id);
        setPosts(posts.filter(post => post._id !== id));
      } catch (error) {
        console.error('Failed to delete post:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <button
            onClick={() => navigate('/create')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Create New Post
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600 text-sm">Total Posts</p>
            <p className="text-3xl font-bold text-blue-600">{stats.totalPosts}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600 text-sm">Total Views</p>
            <p className="text-3xl font-bold text-green-600">{stats.totalViews}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600 text-sm">Total Likes</p>
            <p className="text-3xl font-bold text-red-600">{stats.totalLikes}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <p className="text-gray-600 text-sm">Total Comments</p>
            <p className="text-3xl font-bold text-purple-600">{stats.totalComments}</p>
          </div>
        </div>

        {/* Posts List */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Posts</h2>

        {loading ? (
          <LoadingSpinner />
        ) : posts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-xl text-gray-600 mb-4">You haven't created any posts yet</p>
            <button
              onClick={() => navigate('/create')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Create Your First Post
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                onDelete={() => handleDeletePost(post._id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
