import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * 3D mouse-tracking tilt card. Wraps children in a perspective container
 * and tilts based on cursor position. Inner content should use translateZ
 * (via style) to pop out of the surface.
 */
export const TiltCard = ({ children, className = "", testId, glowColor = "0,240,255" }) => {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["11deg", "-11deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-11deg", "11deg"]);

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: "1200px" }} className="h-full">
      <motion.div
        ref={ref}
        data-testid={testId}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl glass-edge transition-[border-color,box-shadow] duration-300 hover:border-white/30 ${className}`}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 0 40px rgba(${glowColor},0.25)`;
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default TiltCard;
