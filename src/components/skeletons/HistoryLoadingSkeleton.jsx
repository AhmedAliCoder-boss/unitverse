import { memo } from 'react';

const HistoryLoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-12 w-64 rounded-3xl bg-slate-800 animate-pulse" />
        <div className="space-y-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="h-5 w-40 rounded-3xl bg-slate-800 animate-pulse" />
                <div className="h-5 w-20 rounded-3xl bg-slate-800 animate-pulse" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-12 rounded-3xl bg-slate-800 animate-pulse" />
                <div className="h-12 rounded-3xl bg-slate-800 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

HistoryLoadingSkeleton.displayName = 'HistoryLoadingSkeleton';

export default HistoryLoadingSkeleton;
