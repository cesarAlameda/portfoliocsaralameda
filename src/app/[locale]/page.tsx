import Portfolio from "@/components/Portfolio";
import type { Metadata } from "next";

export function generateStaticParams() { return [{ locale: "es" }, { locale: "en" }]; }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? { title: "César Alameda | .NET Backend & a3ERP Integrations", description: ".NET/C# developer in Madrid: a3ERP integrations, SQL Server, Windows services and APIs." }
    : { title: "César Alameda | Backend .NET e integraciones a3ERP", description: "Desarrollador .NET/C# en Madrid: integraciones con a3ERP, SQL Server, servicios Windows y APIs." };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <Portfolio locale={locale === "en" ? "en" : "es"} />;
}
