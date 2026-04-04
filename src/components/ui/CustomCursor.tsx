import { useCursor } from '../../hooks';

export default function CustomCursor() {
  const { cursorRef, ringRef } = useCursor();

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={ringRef} className="custom-cursor-ring" />
    </>
  );
}
