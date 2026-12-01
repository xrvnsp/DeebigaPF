interface ShinyTextProps {
  text: string;
  speedSeconds?: number;
  className?: string;
}

export function ShinyText({
  text,
  speedSeconds = 4.5,
  className = "",
}: ShinyTextProps) {
  return (
    <span
      className={`rb-shiny-text ${className}`.trim()}
      style={{ animationDuration: `${speedSeconds}s` }}
    >
      {text}
    </span>
  );
}
