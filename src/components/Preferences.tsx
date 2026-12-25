"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Languages, Moon, Sun } from "lucide-react";

type Messages = Record<string, string>;
type Translate = (message: string, values?: Record<string, string | number>) => string;

function translator(messages: Messages): Translate {
  return (message, values) => {
    const text = Object.hasOwn(messages, message) ? messages[message] : message;
    return values ? text.replace(/\{(\w+)\}/g, (_, key) => String(values[key])) : text;
  };
}

const english = translator({});
const Language = createContext({ t: english, toggle: () => {}, loading: false });
export const useLanguage = () => useContext(Language);

function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The controls still work for the current page when storage is unavailable.
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [t, setTranslator] = useState<Translate>(() => english);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function loadIndonesian() {
    setLoading(true);
    setFailed(false);
    try {
      const messages = await import("@/data/id.json");
      setTranslator(() => translator(messages.default));
      remember("language", "id");
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    try {
      if (localStorage.getItem("language") === "id") void loadIndonesian();
    } catch {
      // Use the English static export.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = t === english ? "en" : "id";
    if (t === english) return;

    // Next can restore the original title when route metadata hydrates.
    let original = "";
    const metadata = new Map<HTMLMetaElement, string>();
    function syncMetadata() {
      const current = document.title;
      const translated = t(current);
      if (translated !== current) {
        original = current;
        document.title = translated;
      }
      const tags = 'meta[name="description"], meta[property="og:description"], meta[property="og:title"], meta[property="og:locale"]';
      for (const tag of document.head.querySelectorAll<HTMLMetaElement>(tags)) {
        const content = t(tag.content);
        if (content === tag.content) continue;
        metadata.set(tag, tag.content);
        tag.content = content;
      }
    }
    const observer = new MutationObserver(syncMetadata);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true });
    syncMetadata();
    return () => {
      observer.disconnect();
      if (original) document.title = original;
      metadata.forEach((content, tag) => { tag.content = content; });
    };
  }, [t]);

  function toggle() {
    if (t === english) void loadIndonesian();
    else {
      setTranslator(() => english);
      remember("language", "en");
    }
  }

  return (
    <Language.Provider value={{ t, toggle, loading }}>
      {failed && <p role="alert" className="fixed bottom-4 left-4 z-50 bg-surface p-3">Bahasa Indonesia gagal dimuat. Coba lagi.</p>}
      {children}
    </Language.Provider>
  );
}

export function Preferences() {
  const { t, toggle, loading } = useLanguage();
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.dataset.theme === "light"), []);

  function toggleTheme() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    remember("theme", theme);
    setLight(!light);
  }

  const language = t === english ? "Bahasa Indonesia" : "English";
  const theme = t(light ? "Switch to dark mode" : "Switch to light mode");
  return (
    <div className="flex shrink-0 items-center text-ink">
      <button type="button" className="inline-flex h-11 items-center gap-1 rounded-lg px-2 text-xs font-semibold hover:bg-raised"
        aria-label={language} title={language} disabled={loading} onClick={toggle}>
        <Languages size={17} aria-hidden />
        {t === english ? "ID" : "EN"}
      </button>
      <button type="button" className="grid size-11 place-items-center rounded-lg hover:bg-raised"
        aria-label={theme} title={theme} onClick={toggleTheme}>
        {light ? <Moon size={18} aria-hidden /> : <Sun size={18} aria-hidden />}
      </button>
    </div>
  );
}
