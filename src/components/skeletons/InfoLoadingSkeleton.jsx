import { memo } from 'react';

const InfoLoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="h-12 w-48 rounded-3xl bg-slate-800 animate-pulse" />
        <div className="space-y-6 rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20">
          <div className="h-16 rounded-3xl bg-slate-800 animate-pulse" />
          <div className="h-4 w-3/4 rounded-3xl bg-slate-800 animate-pulse" />
          <div className="h-4 w-full rounded-3xl bg-slate-800 animate-pulse" />
          <div className="h-4 w-full max-w-2xl rounded-3xl bg-slate-800 animate-pulse" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="h-40 rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20 animate-pulse" />
          <div className="h-40 rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20 animate-pulse" />
        </div>
      </div>
    </div>
  );
});

InfoLoadingSkeleton.displayName = 'InfoLoadingSkeleton';

export default InfoLoadingSkeleton;
