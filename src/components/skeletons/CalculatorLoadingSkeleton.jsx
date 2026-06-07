import { memo } from 'react';

const CalculatorLoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="h-12 w-64 rounded-3xl bg-slate-800 animate-pulse" />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6 rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20">
            <div className="h-16 rounded-3xl bg-slate-800 animate-pulse" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-20 rounded-3xl bg-slate-800 animate-pulse" />
              <div className="h-20 rounded-3xl bg-slate-800 animate-pulse" />
            </div>
            <div className="h-32 rounded-4xl bg-slate-800 animate-pulse" />
          </div>
          <div className="space-y-6">
            <div className="h-24 rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20 animate-pulse" />
            <div className="h-24 rounded-4xl bg-slate-900 p-6 shadow-xl shadow-black/20 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
});

CalculatorLoadingSkeleton.displayName = 'CalculatorLoadingSkeleton';

export default CalculatorLoadingSkeleton;
