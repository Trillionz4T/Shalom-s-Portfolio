import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

// Same gsap.quickTo technique already used for the floating project
// preview in Works.jsx, just applied to a button's own transform.
const MagneticButton = ({ to, href, onClick, children, className = "" }) => {
  const ref = useRef(null);
  const moveX = useRef(null);
  const moveY = useRef(null);

  const handleMove = (e) => {
    if (!ref.current) return;
    if (!moveX.current) {
      moveX.current = gsap.quickTo(ref.current, "x", {
        duration: 0.5,
        ease: "power3.out",
      });
      moveY.current = gsap.quickTo(ref.current, "y", {
        duration: 0.5,
        ease: "power3.out",
      });
    }
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    moveX.current(relX * 0.35);
    moveY.current(relY * 0.35);
  };

  const handleLeave = () => {
    if (moveX.current) moveX.current(0);
    if (moveY.current) moveY.current(0);
  };

  const baseClass =
    "inline-flex items-center justify-center px-8 py-4 text-sm font-light tracking-[0.2em] uppercase border rounded-full transition-colors duration-300 " +
    className;

  const content = (
    <span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={baseClass}
    >
      {children}
    </span>
  );

  if (to) {
    return (
      <Link to={to} className="inline-block">
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="inline-block">
        {content}
      </a>
    );
  }
  return content;
};

export default MagneticButton;
