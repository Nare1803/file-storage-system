export default function GlobalLoading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute h-full w-full animate-spin rounded-full border-4 border-slate-100 border-t-indigo-600"></div>
        <div className="h-10 w-10 animate-pulse rounded-full bg-indigo-500/20"></div>
      </div>

      <div className="mt-6 text-center">
        <h2 className="text-xl font-black text-slate-800 tracking-tight animate-pulse">
          MS
        </h2>
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">
          Loading...
        </p>
      </div>
    </div>
  );
}
