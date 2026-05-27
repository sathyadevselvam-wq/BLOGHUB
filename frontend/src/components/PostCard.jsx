import React from 'react';
import { Link } from 'react-router-dom';
import { getTimeAgo, truncateText } from '../utils/helpers';

export const PostCard = ({ post, onDelete = null }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={post.image}
          alt={post.title}
          className={`w-full h-full object-cover transition-transform ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute top-4 right-4">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
            {post.category}
          </span>
        </div>
      </div>

      <div className="p-4">
        <Link to={`/post/${post._id}`}>
          <h3 className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors mb-2">
            {post.title}
          </h3>
        </Link>

        <p className="text-gray-600 text-sm mb-4">{truncateText(post.description, 100)}</p>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <span className="flex items-center space-x-1">
            <img
              src={post.author?.profileImage}
              alt={post.author?.username}
              className="w-6 h-6 rounded-full"
            />
            <span>{post.author?.username}</span>
          </span>
          <span>{getTimeAgo(post.createdAt)}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-gray-500">
            <span className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5z" />
              </svg>
              <span>{post.likesCount || 0}</span>
            </span>
            <span className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0L10 9.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{post.commentsCount || 0}</span>
            </span>
          </div>
          <Link
            to={`/post/${post._id}`}
            className="text-blue-600 hover:text-blue-800 font-semibold"
          >
            Read More →
          </Link>
        </div>

        {onDelete && (
          <button
            onClick={onDelete}
            className="mt-4 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};
