import React, { useState, useEffect } from "react";

export default function GlobalCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const move = (e) =>
      setMousePosition({ x: e.clientX, y: e.clientY });

    const hoverOn = () => setIsHovering(true);
    const hoverOff = () => setIsHovering(false);

    window.addEventListener("mousemove", move);

    // Optional: auto hover effect on clickable elements
    document.querySelectorAll("a, button, .tech-card").forEach(el => {
      el.addEventListener("mouseenter", hoverOn);
      el.addEventListener("mouseleave", hoverOff);
    });

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-[9999] transition-transform duration-100 ease-out"
      style={{ left: mousePosition.x, top: mousePosition.y }}
    >
      {/* Orbiting particles */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="cursor-orbit absolute"
          style={{
            width: "4px",
            height: "4px",
            left: "-2px",
            top: "-2px",
            animationDelay: `${i}s`,
          }}
        >
          <div className="w-full h-full rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]" />
        </div>
      ))}

      {/* Main dot */}
      <div
        className="absolute rounded-full transition-all duration-200"
        style={{
          width: isHovering ? "16px" : "12px",
          height: isHovering ? "16px" : "12px",
          left: isHovering ? "-8px" : "-6px",
          top: isHovering ? "-8px" : "-6px",
          background: "white",
          boxShadow: isHovering
            ? "0 0 20px rgba(255,255,255,0.8)"
            : "0 0 10px rgba(255,255,255,0.6)",
        }}
      />

      {/* Core */}
      <div
        className="absolute w-[4px] h-[4px] rounded-full bg-white left-[-2px] top-[-2px]"
        style={{ boxShadow: "0 0 8px rgba(255,255,255,1)" }}
      />
    </div>
  );
}
