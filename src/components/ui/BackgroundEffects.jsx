const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-bg-primary">
      {/* Subtle top indigo ambient wash */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[520px] pointer-events-none opacity-70 blur-[120px]"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(99, 102, 241, 0.14) 0%, rgba(79, 70, 229, 0.05) 45%, transparent 72%)',
        }}
      />

      {/* Hairline bottom-right depth tint */}
      <div
        className="absolute -bottom-48 right-[-10%] w-[800px] h-[500px] pointer-events-none opacity-50 blur-[130px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(129, 140, 248, 0.06) 0%, transparent 70%)',
        }}
      />

      {/* Architectural hairline grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.35) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
};

export default BackgroundEffects;
