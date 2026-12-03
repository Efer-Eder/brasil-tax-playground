"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Liga a interação do Alumínio (lib/aluminio.js, empacotado com o app: sem
 * script de fora, então vale a CSP com nonce) e refaz a entrada das seções a
 * cada troca de rota.
 */
export function Aluminio() {
  const pathname = usePathname();

  useEffect(() => {
    void import("@/lib/aluminio.js");
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
