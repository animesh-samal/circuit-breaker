import { useEffect, useState } from "react";

/* True on a phone, or any window narrower than a tablet held upright, or a
   phone on its side. Those screens get a simple stack of cards instead of the 3D
   tunnel. It reads the answer before the first render, so nobody sees the wrong
   layout flash up first, and it follows a window being resized or a phone being
   turned. */
const QUERY = "(max-width: 820px), (pointer: coarse) and (max-height: 520px)";

export function useCompact(): boolean {
  const [compact, setCompact] = useState(() => window.matchMedia?.(QUERY).matches ?? false);

  useEffect(() => {
    const mq = window.matchMedia?.(QUERY);
    if (!mq) return;
    const onChange = () => setCompact(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return compact;
}
