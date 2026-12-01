import { useCallback, useEffect, useRef, useState } from "react";

interface DecryptedTextProps {
  text: string;
  speedMs?: number;
  characters?: string;
  className?: string;
}

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-";

export function DecryptedText({
  text,
  speedMs = 36,
  characters = DEFAULT_CHARS,
  className = "",
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayText(text);
      return;
    }

    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }

    let revealed = 0;
    timerRef.current = window.setInterval(() => {
      revealed += 0.5;
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === ":" || char === "-") return char;
          if (idx < revealed) return char;
          return characters[Math.floor(Math.random() * characters.length)] ?? char;
        })
        .join("");

      setDisplayText(next);

      if (revealed >= text.length) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setDisplayText(text);
      }
    }, speedMs);
  }, [text, speedMs, characters]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !triggered) {
          setTriggered(true);
          runScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [triggered, runScramble]);

  return (
    <span
      ref={ref}
      onMouseEnter={runScramble}
      className={className}
      aria-label={text}
    >
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}
