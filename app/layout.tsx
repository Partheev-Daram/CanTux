import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CanTux™ — The cleanest sip",
  description: "An immersive product story for the future of beverage packaging.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
