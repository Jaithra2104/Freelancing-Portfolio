export default function MobileToast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-[max(1rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-50 w-[min(320px,calc(100vw-2rem))] rounded-full bg-slate-900/90 text-white backdrop-blur-md shadow-capsule px-4 py-2 text-xs font-medium text-center pointer-events-none animate-fade-in"
    >
      {message}
    </div>
  );
}
