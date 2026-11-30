"use client";

import { useLayoutEffect } from "react";

export function PageBannerFlag() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-banner", "");
    return () => root.removeAttribute("data-banner");
  }, []);

  return null;
}
