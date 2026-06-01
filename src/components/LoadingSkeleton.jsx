import { memo } from 'react';

const LoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4">
      <div className="max-w-md w-full">
        {/* Logo Skeleton */}
        <div className="flex items-center justify-center mb-8">
          <div className="w-16 h-16 bg-gray-700 rounded-lg animate-pulse"></div>
          <div className="ml-4 space-y-2">
            <div className="w-32 h-6 bg-gray-700 rounded animate-pulse"></div>
            <div className="w-48 h-4 bg-gray-700 rounded animate-pulse"></div>
          </div>
        </div>

        {/* Content Skeleton */}
        <div className="bg-gray-800 rounded-2xl shadow-xl p-6 space-y-4">
          <div className="w-3/4 h-8 bg-gray-700 rounded animate-pulse"></div>
          <div className="space-y-3">
            <div className="w-full h-12 bg-gray-700 rounded animate-pulse"></div>
            <div className="w-full h-12 bg-gray-700 rounded animate-pulse"></div>
            <div className="w-full h-12 bg-gray-700 rounded animate-pulse"></div>
          </div>
          <div className="w-1/2 h-12 bg-gray-700 rounded animate-pulse"></div>
        </div>

        {/* Loading Text */}
        <div className="text-center mt-6">
          <div className="inline-flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          <p className="text-gray-400 text-sm mt-2">Loading...</p>
        </div>
      </div>
    </div>
  );
});

LoadingSkeleton.displayName = 'LoadingSkeleton';

export default LoadingSkeleton;
