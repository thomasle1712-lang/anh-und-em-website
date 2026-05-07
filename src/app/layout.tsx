import type { Metadata } from "next";
import { Cormorant, Karla } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anh&Em Vietnamese Kitchen | Forchheim",
  description:
    "Authentische vietnamesische Küche in Forchheim. Pho, Sommerrollen, Banh Mi und mehr.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body
        className={`${cormorant.variable} ${karla.variable} font-body antialiased grain`}
      >
        {children}
      </body>
    </html>
  );
}
