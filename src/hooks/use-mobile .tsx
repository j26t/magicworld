import { useEffect, useState } from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // If running during SSR (Next.js), avoid accessing window
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia((max - width: ${ MOBILE_BREAKPOINT - 1}px));

  // Set initial value
  setIsMobile(mediaQuery.matches);

  // Listener
  const handleChange = (event: MediaQueryListEvent) => {
    setIsMobile(event.matches);
  };

  // Add listener (modern)
  mediaQuery.addEventListener("change", handleChange);

  return () => {
    mediaQuery.removeEventListener("change", handleChange);
  };
}, []);

return isMobile;
}