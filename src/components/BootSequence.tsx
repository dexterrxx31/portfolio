import { useEffect, useState } from "react";

const bootLines = [
  "Booting riyan-os 6.1.0-backend (tty1)",
  "[ OK ] Mounted /dev/portfolio",
  "[ OK ] Started Theme Manager",
  "[ OK ] Reached target Multi-User System",
];

export default function BootSequence() {
  const [visibleLines, setVisibleLines] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? bootLines.length
      : 1,
  );

  useEffect(() => {
    if (visibleLines >= bootLines.length) return;
    const timer = window.setTimeout(() => setVisibleLines(visibleLines + 1), 180);
    return () => window.clearTimeout(timer);
  }, [visibleLines]);

  return (
    <ul className="mt-3 space-y-1 border-t border-line pt-3 text-slate-300">
      {bootLines.slice(0, visibleLines).map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}
