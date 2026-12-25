"use client";

import { useLanguage } from "@/components/Preferences";
import { useRef, useState, type ComponentProps } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize, ZoomIn, ZoomOut } from "lucide-react";
import { Dialog } from "./Dialog";

type Slide = { src: string; caption: string };
type Props = ComponentProps<"a"> & {
  href: string;
  slides?: Slide[];
  caption?: string;
  pdf?: string;
};

const control = "grid size-11 shrink-0 place-items-center rounded-lg hover:bg-raised disabled:opacity-40";

export function ImageLink({ href, slides, caption, children, pdf, ...props }: Props) {
  const { t } = useLanguage();
  const [index, setIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [ratio, setRatio] = useState(1);
  const [full, setFull] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const images = slides ?? [{ src: href, caption: caption ?? props["aria-label"] ?? "Image preview" }];
  const slide = index === null ? null : images[index];
  const multiple = images.length > 1;

  function move(delta: number) {
    setIndex((current) => ((current ?? 0) + delta + images.length) % images.length);
    setZoom(1);
  }

  return (
    <>
      <a
        {...props}
        href={href}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          setZoom(1);
          setFull(false);
          setIndex(
            Math.max(
              0,
              images.findIndex((item) => item.src === href),
            ),
          );
        }}
      >
        {children}
      </a>
      {slide && (
        <Dialog
          title={pdf ? t("Certificate") : multiple ? t("Image {count} of {total}", { count: index! + 1, total: images.length }) : t("Image preview")}
          wide
          full={full}
          onClose={() => setIndex(null)}
          onKeyDown={(event) => {
            if (zoom > 1) return;
            if (multiple && event.key === "ArrowLeft") move(-1);
            if (multiple && event.key === "ArrowRight") move(1);
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-1 border-b border-rule">
            {multiple && (
              <button className={control} aria-label={t("Previous image")} onClick={() => move(-1)}>
                <ChevronLeft size={19} />
              </button>
            )}
            <button
              className={control}
              aria-label={t("Zoom out")}
              disabled={zoom === 1}
              onClick={() => setZoom(zoom - 1)}
            >
              <ZoomOut size={18} />
            </button>
            <button
              className={control}
              aria-label={t("Zoom in")}
              disabled={zoom === 4}
              onClick={() => setZoom(zoom + 1)}
            >
              <ZoomIn size={18} />
            </button>
            <button
              className={control}
              aria-label={t(full ? "Exit full screen" : "Full screen")}
              onClick={() => setFull(!full)}
            >
              {full ? <Minimize size={18} /> : <Maximize size={18} />}
            </button>
            {multiple && (
              <button className={control} aria-label={t("Next image")} onClick={() => move(1)}>
                <ChevronRight size={19} />
              </button>
            )}
          </div>
          <div
            key={slide.src}
            className="overflow-auto overscroll-contain bg-black"
            style={{
              containerType: "size",
              height: full ? "max(38dvh, calc(100dvh - 218px))" : ratio < 1 ? "58dvh" : "min(56dvh, 75vw)",
            }}
            onTouchStart={(e) => {
              const point = e.touches[0];
              touch.current = e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
            }}
            onTouchEnd={(e) => {
              if (zoom !== 1 || !multiple || !touch.current) return;
              const dx = e.changedTouches[0].clientX - touch.current.x;
              const dy = e.changedTouches[0].clientY - touch.current.y;
              if (Math.abs(dx) > Math.max(50, Math.abs(dy))) move(dx < 0 ? 1 : -1);
            }}
          >
            <div className="flex min-h-full w-max min-w-full items-center justify-center">
              <img
                src={slide.src}
                alt={t(slide.caption)}
                className="h-auto max-w-none"
                onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
                style={{ width: `min(${zoom * 100}cqw, ${zoom * ratio * 100}cqh)` }}
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 px-4 py-2 text-sm">
            <p aria-live="polite" className="max-w-prose text-copy">
              {t(slide.caption)}
            </p>
            <a
              href={pdf ?? slide.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-accent hover:underline"
            >
              {t(pdf ? "Open PDF (Indonesian)" : "Open original image")} ↗
            </a>
          </div>
        </Dialog>
      )}
    </>
  );
}
