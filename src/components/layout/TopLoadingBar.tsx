interface TopLoadingBarProps {
  progress: number;
  visible: boolean;
}

export function TopLoadingBar({ progress, visible }: TopLoadingBarProps) {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 right-0 top-0 z-[9999] h-[3px] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className="h-full bg-gradient-to-r from-primary-dark via-primary to-emerald-400 shadow-[0_0_10px_rgba(21,148,127,0.8)] transition-[width] duration-200 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
