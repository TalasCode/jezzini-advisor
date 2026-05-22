export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-midnight px-6 text-white">
      <div className="text-center">
        <div className="mx-auto h-16 w-16 animate-spin rounded-full border-2 border-white/20 border-t-gold" />
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.28em] text-white/72">
          Jezzini Risk Advisory
        </p>
      </div>
    </div>
  );
}
