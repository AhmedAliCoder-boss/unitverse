import { memo } from 'react';

const NotFoundLoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">
      <div className="max-w-3xl w-full text-center space-y-8">
        <div className="mx-auto h-20 w-20 rounded-full bg-slate-800 animate-pulse" />
        <div className="space-y-4">
          <div className="mx-auto h-8 w-56 rounded-3xl bg-slate-800 animate-pulse" />
          <div className="mx-auto h-4 w-72 rounded-3xl bg-slate-800 animate-pulse" />
          <div className="mx-auto h-4 w-60 rounded-3xl bg-slate-800 animate-pulse" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-20 rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20 animate-pulse" />
          <div className="h-20 rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20 animate-pulse" />
        </div>
      </div>
    </div>
  );
});

NotFoundLoadingSkeleton.displayName = 'NotFoundLoadingSkeleton';

export default NotFoundLoadingSkeleton;
