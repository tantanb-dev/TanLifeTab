// app/layout.tsx
import type { Metadata } from "next";
import localFont from "next/font/local";

// 2. Define Pixeloid Font
export const pixeloid = localFont({
  src: "../public/fonts/PixeloidSans.ttf", // Direct string path for single file
  variable: "--font-pixeloid",
  display: "swap",
});

// 3. Define Gaseok Font
export const gaseok = localFont({
  src: "../public/fonts/Gasoek-Heavy.ttf", // Ensure this filename is exactly correct
  variable: "--font-gaseok",
  display: "swap",
  weight: "400", // Optional: helps with fallbacks
});