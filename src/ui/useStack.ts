// Screen stack with the system back gesture: each pushed screen adds a
// history entry, and Back (Android, browser, keyboard) pops it.
import { useCallback, useEffect, useState } from "react";

export function useStack<S>(initial: S[] = []) {
  const [stack, setStack] = useState<S[]>(initial);
  useEffect(() => {
    const onPop = () => setStack((s) => s.slice(0, -1));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const push = useCallback((screen: S) => {
    window.history.pushState({ depth: Date.now() }, "");
    setStack((s) => [...s, screen]);
  }, []);
  const pop = useCallback(() => window.history.back(), []);
  const reset = useCallback(() => setStack([]), []);
  return { top: stack.at(-1), depth: stack.length, push, pop, reset };
}
