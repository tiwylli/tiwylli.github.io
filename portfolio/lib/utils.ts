import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const sectionWrapper =
  "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
