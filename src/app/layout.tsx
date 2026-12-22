import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { es } from "@/messages/es";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: es.meta.title,
  description: es.meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${bricolage.variable} ${figtree.variable} antialiased`}
    >
      <body className="kg flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
