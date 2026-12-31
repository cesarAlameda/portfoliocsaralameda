import "./globals.css";
import type { ReactNode } from "react";
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es"><body>
    <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){if(!document.documentElement.dataset.revealReady)document.documentElement.classList.add('revelar-todo')},3000)" }} />
    {children}</body></html>;
}
