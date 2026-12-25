"use client";

import { useLanguage } from "@/components/Preferences";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop({ inline = false }: { inline?: boolean }) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return visible ? (
    <a
      href="#"
      aria-label={t("Back to top")}
      title={t("Back to top")}
      className={`size-11 shrink-0 place-items-center rounded-full text-accent hover:bg-tint ${inline ? "grid xl:hidden" : "fixed bottom-4 right-6 z-40 hidden border border-rule bg-surface shadow-lg xl:grid"}`}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </a>
  ) : null;
}
