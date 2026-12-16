import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "César Alameda | .NET Backend, a3ERP & Applied AI",
  description:
    "Backend developer in Madrid specialising in C#, .NET and a3ERP integrations, with applied AI for business processes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
