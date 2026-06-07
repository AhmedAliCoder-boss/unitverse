import { memo } from 'react';

const DefaultLoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-8">
      <div className="max-w-3xl w-full space-y-8">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-3xl bg-slate-800 animate-pulse" />
          <div className="space-y-3 flex-1">
            <div className="h-6 w-48 rounded-3xl bg-slate-800 animate-pulse" />
            <div className="h-4 w-72 rounded-3xl bg-slate-800 animate-pulse" />
          </div>
        </div>

        <div className="rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20 space-y-4">
          <div className="h-12 rounded-3xl bg-slate-800 animate-pulse" />
          <div className="space-y-4">
            <div className="h-10 rounded-3xl bg-slate-800 animate-pulse" />
            <div className="h-10 rounded-3xl bg-slate-800 animate-pulse" />
            <div className="h-10 rounded-3xl bg-slate-800 animate-pulse" />
          </div>
          <div className="h-12 rounded-3xl bg-slate-800 animate-pulse" />
        </div>

        <div className="text-center text-slate-400">
          <div className="mx-auto inline-flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-sky-500 animate-bounce" />
            <div className="h-2 w-2 rounded-full bg-sky-500 animate-bounce" style={{ animationDelay: '0.1s' }} />
            <div className="h-2 w-2 rounded-full bg-sky-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
          <p className="mt-4">Loading content…</p>
        </div>
      </div>
    </div>
  );
});

DefaultLoadingSkeleton.displayName = 'DefaultLoadingSkeleton';

export default DefaultLoadingSkeleton;
