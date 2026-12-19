/* Fixed, still background: a soft warm wash behind the content. Nothing in it moves. */
export function BackgroundLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[-10] overflow-hidden">
      <div className="flow-blob flow-blob-a" />
      <div className="flow-blob flow-blob-b" />
    </div>
  );
}
