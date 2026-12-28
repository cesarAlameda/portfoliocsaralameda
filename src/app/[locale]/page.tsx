import Portfolio from "@/components/Portfolio";
import type { Metadata } from "next";

export function generateStaticParams() { return [{ locale: "es" }, { locale: "en" }]; }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? { title: "César Alameda | .NET Backend, a3ERP & Applied AI", description: "Backend developer in Madrid specialising in C#, .NET and a3ERP integrations, with applied AI and a Java/Spring Boot background." }
    : { title: "César Alameda | Backend .NET, a3ERP e IA aplicada", description: "Desarrollador backend en Madrid especializado en C#, .NET e integraciones con a3ERP, con IA aplicada y base en Java y Spring Boot." };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <Portfolio locale={locale === "en" ? "en" : "es"} />;
}
