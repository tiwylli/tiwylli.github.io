"use client";

import { useTheme } from "next-themes";

import CvtBackground from "@/components/CvtBackground";

const lightPalette = ["#f8fff641", "#ecfff33d", "#e3f9e83d", "#d6f5de4b"];
const darkPalette = ["#020302ff", "#050805ff", "#080d08ff", "#0b0d10"];

type BackgroundDensity = "home" | "detail";

type BackgroundLayerProps = {
  density?: BackgroundDensity;
};

const siteCounts: Record<BackgroundDensity, number> = {
  home: 200,
  detail: 1000,
};

export function BackgroundLayer({ density = "detail" }: BackgroundLayerProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <CvtBackground
      numSites={siteCounts[density]}
      palette={isDark ? darkPalette : lightPalette}
      strokeColor={
        isDark ? "rgba(52, 211, 153, 0.25)" : "rgba(16, 185, 129, 0.22)"
      }
    />
  );
}
