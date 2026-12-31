import Portfolio from "@/components/Portfolio";
import type { Metadata } from "next";

export function generateStaticParams() { return [{ locale: "es" }, { locale: "en" }]; }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? { title: "César Alameda | .NET Backend & a3ERP Integrations", description: "Backend developer in Madrid specialising in C#, .NET, SQL and a3ERP integrations, with a Java/Spring Boot background. Uses AI as an everyday tool (Claude Code); does not build AI integrations." }
    : { title: "César Alameda | Backend .NET e integraciones a3ERP", description: "Desarrollador backend en Madrid especializado en C#, .NET, SQL e integraciones con a3ERP, con base en Java y Spring Boot. Usa la IA como herramienta en su día a día (Claude Code); no hace integraciones con IA." };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <Portfolio locale={locale === "en" ? "en" : "es"} />;
}
