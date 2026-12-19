export default function CameraPreview({ videoRef, showPreview, isEnabled }) {
  return (
    <div
      className={
        showPreview && isEnabled
          ? 'relative w-28 sm:w-full aspect-[4/3] mx-auto rounded-xl overflow-hidden bg-slate-900 border border-surface-border'
          : 'sr-only'
      }
      aria-hidden={!showPreview || !isEnabled}
    >
      <video
        ref={videoRef}
        playsInline
        muted
        className="w-full h-full object-cover -scale-x-100"
      />
      {showPreview && isEnabled && (
        <span className="absolute bottom-1.5 left-2 rounded bg-slate-900/70 px-1.5 py-0.5 text-[10px] font-mono text-white">
          Local Preview
        </span>
      )}
    </div>
  );
}
