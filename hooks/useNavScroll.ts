"use client";

import { useEffect } from "react";

/**
 * useNavScroll
 *
 * Detects scroll direction and drives nav visibility by writing
 * --nav-offset directly onto :root — no React state, no re-renders.
 *
 * --nav-offset is always 0px (nav visible) or -var(--nav-h) (nav hidden).
 *
 * Both the Navbar and the SideNav read this variable so they stay
 * perfectly in sync without any prop drilling or context.
 */
export function useNavScroll() {
  useEffect(() => {
    const root = document.documentElement;

    let lastScrollY = window.scrollY;
    let ticking = false;
    let navVisible = true;

    // How many px the user must scroll before we react — prevents
    // triggering on tiny jitter at the top of the page.
    const THRESHOLD = 8;

    const update = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;

      // ── At the very top: always show nav ──
      if (currentY <= 0) {
        if (!navVisible) {
          navVisible = true;
          root.style.setProperty("--nav-offset", "0px");
        }
        lastScrollY = currentY;
        ticking = false;
        return;
      }

      if (Math.abs(delta) >= THRESHOLD) {
        const shouldShow = delta < 0; // scrolling UP → show

        if (shouldShow !== navVisible) {
          navVisible = shouldShow;
          root.style.setProperty(
            "--nav-offset",
            navVisible ? "0px" : "calc(-1 * var(--nav-h))"
          );
        }

        lastScrollY = currentY;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    // Initialise
    root.style.setProperty("--nav-offset", "0px");

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}
