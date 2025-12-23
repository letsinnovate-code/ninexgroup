import "./globals.css";
import { Be_Vietnam_Pro, Manrope, Lato } from "next/font/google";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
});

export const metadata = {
  title: "NineXgroup - Business Growth Simplified",
  description: "We power branding, technology, operations & global scaling so you can focus on growth.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${beVietnam.className} ${manrope.variable} ${lato.variable}`}>{children}</body>
    </html>
  );
}
