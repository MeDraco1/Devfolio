import type { Metadata } from "next";
import "./globals.css";
import InteractionEffects from "@/components/InteractionEffects";

export const metadata: Metadata = {
  title: "Draco | Developer",
  description: "Portfolio of Draco, an independent developer creating web applications, games, desktop tools, and software prototypes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}<InteractionEffects /></body>
    </html>
  );
}
