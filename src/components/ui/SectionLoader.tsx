export function SectionLoader() {
  return (
    <div className="w-full py-24 flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-[var(--brand)] border-t-transparent animate-spin"></div>
        <p className="text-[var(--text-muted)] text-sm font-medium animate-pulse">Loading section...</p>
      </div>
    </div>
  );
}
