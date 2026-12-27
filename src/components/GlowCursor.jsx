import { useEffect, useRef } from "react";

// Moves the dot directly through a ref, so mouse movement never re-renders React.
export default function GlowCursor() {
  const dotRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;

    const handleMove = (e) => {
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      dot.dataset.visible = "true";
      dot.dataset.active = String(
        Boolean(e.target.closest?.("a, button, input, textarea")),
      );
    };
    const handleLeave = () => {
      dot.dataset.visible = "false";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div ref={dotRef} className="glow-cursor" aria-hidden="true">
      <span />
    </div>
  );
}
