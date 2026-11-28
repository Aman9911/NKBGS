"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const ROUTE_START_EVENT = "nkbgs:route-start";

export const startRouteProgress = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(ROUTE_START_EVENT));
  }
};

const RouteProgress = () => {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const timerRef = useRef(null);
  const safetyRef = useRef(null);
  const hideRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (safetyRef.current) clearTimeout(safetyRef.current);
    if (hideRef.current) clearTimeout(hideRef.current);
  }, []);

  const startProgress = useCallback(() => {
    clearTimers();
    setFading(false);
    setVisible(true);
    setProgress(25);

    timerRef.current = setInterval(() => {
      setProgress((prev) => (prev < 90 ? prev + (92 - prev) * 0.18 : prev));
    }, 110);

    safetyRef.current = setTimeout(() => {
      clearTimers();
      setFading(true);
      hideRef.current = setTimeout(() => {
        setVisible(false);
        setFading(false);
        setProgress(0);
      }, 220);
    }, 6000);
  }, [clearTimers]);

  useEffect(() => {
    if (!visible) return undefined;
    clearTimers();
    setProgress(100);
    setFading(true);
    hideRef.current = setTimeout(() => {
      setVisible(false);
      setFading(false);
      setProgress(0);
    }, 260);
    return () => {
      if (hideRef.current) clearTimeout(hideRef.current);
    };
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const handleClick = (event) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = event.target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      const target = anchor.getAttribute("target");
      if (
        !href ||
        target === "_blank" ||
        anchor.hasAttribute("download") ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }

      try {
        const url = new URL(anchor.href, window.location.origin);
        if (url.origin !== window.location.origin) return;
        if (
          url.pathname === window.location.pathname &&
          url.search === window.location.search
        ) {
          return;
        }
      } catch {
        return;
      }

      startProgress();
    };

    const handleCustomStart = () => startProgress();
    const handlePopState = () => startProgress();

    document.addEventListener("click", handleClick, true);
    window.addEventListener(ROUTE_START_EVENT, handleCustomStart);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener(ROUTE_START_EVENT, handleCustomStart);
      window.removeEventListener("popstate", handlePopState);
      clearTimers();
    };
  }, [clearTimers, startProgress]);

  if (!visible && progress === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 z-[100] h-[3.5px] bg-[#10243A]/10 dark:bg-white/10 pointer-events-none transition-opacity duration-200 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className="h-full bg-gradient-to-r from-[#9A7A3A] via-[#C8A96B] to-[#F0D699] shadow-[0_0_12px_rgba(200,169,107,0.95)] transition-all duration-200 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default RouteProgress;
