import { memo } from 'react';

const FavoritesLoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="h-12 w-56 rounded-3xl bg-slate-800 animate-pulse" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="h-52 rounded-4xl bg-slate-900 p-5 shadow-xl shadow-black/20 animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
});

FavoritesLoadingSkeleton.displayName = 'FavoritesLoadingSkeleton';

export default FavoritesLoadingSkeleton;
