import { memo } from 'react';

const HomeLoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-center">
          <div className="space-y-6">
            <div className="h-12 w-48 rounded-3xl bg-slate-800 animate-pulse" />
            <div className="h-16 w-full max-w-3xl rounded-3xl bg-slate-800 animate-pulse" />
            <div className="h-4 w-full max-w-2xl rounded-3xl bg-slate-800 animate-pulse" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="h-28 rounded-4xl bg-slate-800 animate-pulse" />
              <div className="h-28 rounded-4xl bg-slate-800 animate-pulse" />
              <div className="h-28 rounded-4xl bg-slate-800 animate-pulse" />
            </div>
          </div>
          <div className="h-96 rounded-[2rem] bg-slate-800 animate-pulse" />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="h-48 rounded-[2rem] bg-slate-800 animate-pulse" />
          <div className="h-48 rounded-[2rem] bg-slate-800 animate-pulse" />
          <div className="h-48 rounded-[2rem] bg-slate-800 animate-pulse" />
        </div>
      </div>
    </div>
  );
});

HomeLoadingSkeleton.displayName = 'HomeLoadingSkeleton';

export default HomeLoadingSkeleton;
