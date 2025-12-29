import { useEffect, useState } from "react";

export default function NeonCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = "none";
    return () => {
      document.body.style.cursor = "default";
    };
  }, []);

  useEffect(() => {
    let animationFrame;

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const animate = () => {
      setFollowerPos((prev) => ({
        x: prev.x + (mousePos.x - prev.x) / 6,
        y: prev.y + (mousePos.y - prev.y) / 6,
      }));
      animationFrame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, [mousePos]);

  useEffect(() => {
    const hoverElements = document.querySelectorAll(
      "a, button, .nav-link, .interactive"
    );

    const enter = () => setHovered(true);
    const leave = () => setHovered(false);

    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    return () => {
      hoverElements.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <>
      {/* Inner neon dot */}
      <div
        className="pointer-events-none fixed z-9999 rounded-full transition-transform duration-50"
        style={{
          width: "15px",
          height: "15px",
          background: "#00eaff",
          boxShadow:
            "0 0 5px #00eaff, 0 0 10px #00eaff, 0 0 20px #00eaff, 0 0 30px #00eaff",
          transform: `translate(${mousePos.x}px, ${mousePos.y}px) translate(-50%, -50%)`,
        }}
      />

      {/* Outer follower circle */}
      <div
        className="pointer-events-none fixed z-9998 rounded-full transition-all duration-150"
        style={{
          width: hovered ? "50px" : "35px",
          height: hovered ? "50px" : "35px",
          border: "2px solid #00eaff",
          filter: hovered
            ? "drop-shadow(0 0 25px #00eaff)"
            : "drop-shadow(0 0 15px #00eaff)",
          transform: `translate(${followerPos.x}px, ${followerPos.y}px) translate(-50%, -50%)`,
        }}
      />
    </>
  );
}
