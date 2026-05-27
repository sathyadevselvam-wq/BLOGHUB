import React from 'react';
import { useAuth } from '../hooks/useAuth';

export const Comment = ({ comment, onDelete = null }) => {
  const { user } = useAuth();
  const isAuthor = user?.id === comment.user?._id;

  return (
    <div className="border-l-4 border-blue-600 pl-4 py-2 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img
            src={comment.user?.profileImage}
            alt={comment.user?.username}
            className="w-8 h-8 rounded-full"
          />
          <div>
            <p className="font-semibold text-gray-800">{comment.user?.username}</p>
            <p className="text-xs text-gray-500">
              {new Date(comment.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        {isAuthor && onDelete && (
          <button
            onClick={onDelete}
            className="text-red-600 hover:text-red-800 text-sm"
          >
            Delete
          </button>
        )}
      </div>
      <p className="text-gray-700 mt-2">{comment.content}</p>
    </div>
  );
};
