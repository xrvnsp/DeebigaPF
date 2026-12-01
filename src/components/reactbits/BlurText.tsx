import { useEffect, useState } from "react";

interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: "words" | "letters";
  className?: string;
}

export function BlurText({
  text,
  delay = 85,
  animateBy = "words",
  className = "",
}: BlurTextProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const segments = animateBy === "words" ? text.split(" ") : text.split("");

  return (
    <span className={`rb-blur-text ${visible ? "is-visible" : ""} ${className}`.trim()}>
      {segments.map((segment, index) => (
        <span
          key={`${segment}-${index}`}
          className="rb-blur-segment"
          style={{ transitionDelay: `${index * delay}ms` }}
        >
          {segment === " " ? "\u00A0" : segment}
          {animateBy === "words" && index < segments.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
