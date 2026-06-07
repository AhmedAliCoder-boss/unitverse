import { memo } from 'react';

const ConverterLoadingSkeleton = memo(() => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-8">
      <div className="w-full max-w-6xl space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="w-48 h-10 bg-slate-800 rounded-3xl animate-pulse"></div>
            <div className="w-72 h-4 bg-slate-800 rounded-3xl animate-pulse"></div>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <div className="w-20 h-10 bg-slate-800 rounded-3xl animate-pulse"></div>
            <div className="w-20 h-10 bg-slate-800 rounded-3xl animate-pulse"></div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-6">
            <div className="bg-slate-900 rounded-4xl p-6 shadow-2xl shadow-black/30">
              <div className="h-14 bg-slate-800 rounded-3xl animate-pulse mb-6"></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-28 bg-slate-800 rounded-3xl animate-pulse"></div>
                <div className="h-28 bg-slate-800 rounded-3xl animate-pulse"></div>
                <div className="h-28 bg-slate-800 rounded-3xl animate-pulse"></div>
                <div className="h-28 bg-slate-800 rounded-3xl animate-pulse"></div>
              </div>
            </div>
            <div className="bg-slate-900 rounded-4xl p-6 shadow-2xl shadow-black/30">
              <div className="h-16 bg-slate-800 rounded-3xl animate-pulse mb-4"></div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="h-20 bg-slate-800 rounded-3xl animate-pulse"></div>
                <div className="h-20 bg-slate-800 rounded-3xl animate-pulse"></div>
                <div className="h-20 bg-slate-800 rounded-3xl animate-pulse"></div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="h-96 bg-slate-800 rounded-4xl animate-pulse"></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-24 bg-slate-800 rounded-3xl animate-pulse"></div>
              <div className="h-24 bg-slate-800 rounded-3xl animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

ConverterLoadingSkeleton.displayName = 'ConverterLoadingSkeleton';

export default ConverterLoadingSkeleton;
