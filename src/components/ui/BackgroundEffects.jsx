const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-bg-primary">
      {/* Airy pastel sky ambient wash at top */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1200px] h-[560px] pointer-events-none opacity-80 blur-[110px]"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(147, 197, 253, 0.28) 0%, rgba(199, 210, 254, 0.16) 45%, transparent 72%)',
        }}
      />

      {/* Soft mint/ice counter-wash bottom-right */}
      <div
        className="absolute -bottom-44 right-[-10%] w-[860px] h-[520px] pointer-events-none opacity-65 blur-[120px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(186, 230, 253, 0.24) 0%, rgba(167, 243, 208, 0.10) 50%, transparent 72%)',
        }}
      />

      {/* Delicate architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(15, 23, 42, 0.45) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15, 23, 42, 0.45) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
};

export default BackgroundEffects;
