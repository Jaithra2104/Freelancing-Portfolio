const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-bg-primary">
      {/* Ultra-subtle warm amber ambient wash at the top */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] pointer-events-none opacity-60 blur-[100px]"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(194, 65, 12, 0.05) 0%, rgba(217, 119, 6, 0.02) 40%, transparent 70%)',
        }}
      />

      {/* Very faint secondary warm tint in bottom-right */}
      <div
        className="absolute -bottom-40 right-[-10%] w-[800px] h-[500px] pointer-events-none opacity-40 blur-[120px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(234, 88, 12, 0.03) 0%, transparent 70%)',
        }}
      />

      {/* Subtle warm architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(41, 37, 36, 0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(41, 37, 36, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
};

export default BackgroundEffects;
