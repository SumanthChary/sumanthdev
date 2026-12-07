/**
 * The drafting-board backdrop: a faint grid across the page and two thin rails that mark the
 * content column on wide screens. Fixed behind the content so every section sits on it.
 */
export function PageFrame() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="draft-grid absolute inset-0" />
      <div className="absolute inset-y-0 left-[max(0px,calc(50%-600px))] hidden w-[min(1200px,100%)] border-x border-border-strong min-[1280px]:block" />
    </div>
  );
}

/** A hatched divider strip, the drafting-board "section break". */
export function Hatch({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`draft-hatch -mb-px h-[22px] border-y border-border-strong ${className}`}
    />
  );
}
