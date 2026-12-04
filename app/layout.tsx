import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Introduce Yourself in French · ₹399 | French Speaking Daily",
  description: "A 90-minute live online French workshop for Indian beginners. Practise a 45–60-second self-introduction in a small group. ₹399 per person.",
  openGraph: {
    title: "Your first French words. Your own story.",
    description: "Introduce yourself in French · 90 minutes · Live online · ₹399 · Complete beginners welcome.",
    locale: "en_IN",
    type: "website",
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
