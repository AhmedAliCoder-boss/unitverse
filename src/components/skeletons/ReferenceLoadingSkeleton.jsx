import { memo } from 'react';

const ReferenceLoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="h-12 w-64 rounded-3xl bg-slate-800 animate-pulse" />
        <div className="rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20">
          <div className="h-14 rounded-3xl bg-slate-800 animate-pulse mb-6" />
          <div className="space-y-4">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="grid gap-4 sm:grid-cols-[0.6fr_0.4fr]">
                <div className="h-12 rounded-3xl bg-slate-800 animate-pulse" />
                <div className="h-12 rounded-3xl bg-slate-800 animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

ReferenceLoadingSkeleton.displayName = 'ReferenceLoadingSkeleton';

export default ReferenceLoadingSkeleton;
