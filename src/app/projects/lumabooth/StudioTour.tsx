"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { ImageLink } from "@/components/ImageLink";
import { useLanguage } from "@/components/Preferences";

const groups = [
  {
    name: "Capture",
    screens: [
      { file: "studio", label: "Session setup", caption: "Choose a layout before turning on the camera. Classic strip starts with four empty slots and a three-second timer." },
      { file: "camera", label: "Crop guide", caption: "The outline marks what will fit in the first of three frames. The mirror control helps when a shot includes writing." },
      { file: "pause", label: "Pause a session", caption: "Pausing holds the current shot. Resume when everyone is ready, or stop and keep the shots already taken." },
      { file: "result", label: "First print", caption: "Once the third slot fills, the studio switches to the finished strip. You can return to the camera without losing the other frames." },
    ],
  },
  {
    name: "Edit",
    screens: [
      { file: "filter", label: "Photo filters", caption: "The Rose filter changes all three photos together. The thumbnails show how each of the 14 filters will look on the current shot." },
      { file: "frame", label: "Frame library", caption: "Peta Langit wraps the same three shots in a starry border. You can edit the printed title or hide it." },
      { file: "collage", label: "Collage templates", caption: "Pesisir places two photos at an angle on a beach postcard. Changing the template also changes the number and shape of the slots." },
      { file: "stickers", label: "Stickers", caption: "Sparkles adds small stars over the photos. Switch to hearts or remove the decoration without retaking a shot." },
      { file: "light", label: "Brightness", caption: "The slider adjusts the print while the preview stays visible. Reset returns the brightness to 100%." },
    ],
  },
  {
    name: "Save & revisit",
    screens: [
      { file: "review", label: "Review & export", caption: "Replay a Live Photo, download its original clip or retake just one slot. The JPG button saves the complete strip with its frame and custom title." },
      { file: "restore", label: "Restored draft", caption: "After a reload, the three photos, Velvet Star frame and custom title return together. The draft expires 24 hours after the last capture." },
      { file: "phone", label: "Mobile result", caption: "On a narrow screen, the print sits above the download and share buttons. A shortcut jumps to the editor below." },
      { file: "login", label: "Sign in or register", caption: "The studio works without an account. The sign-in page offers email registration and a direct route back to the camera." },
      { file: "account-demo", label: "Account preview", caption: "This local preview uses sample data and the account page code. The gallery lists saved sessions with controls to open or delete each one." },
    ],
  },
];

const screens = groups.flatMap(group => group.screens);
const path = (file: string) => "/lumabooth/" + file + ".webp";
const gallery = screens.map(({ file, caption }) => ({ src: path(file), caption }));

export function StudioTour() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const screen = screens[index];
  const group = groups.find(item => item.screens.includes(screen))!;

  function move(delta: number) {
    setIndex(current => (current + delta + screens.length) % screens.length);
  }

  return (
    <section id="tour" className="py-10" aria-labelledby="tour-title">
      <h2 id="tour-title" className="text-3xl font-semibold tracking-tight">{t("Inside LumaBooth")}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        {t("I used a simulated camera with illustrated cats to take these screenshots in the Indonesian studio. The account preview uses sample data.")}
      </p>
      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[19rem_1fr] lg:gap-8">
        <label className="grid gap-2 text-sm text-copy lg:hidden">{t("Choose a screen")}
          <select value={screen.file} onChange={e => setIndex(screens.findIndex(s => s.file === e.target.value))}
            className="min-h-11 w-full rounded-lg border border-rule bg-surface px-3 text-base">
            {groups.map(item => (
              <optgroup key={item.name} label={t(item.name)}>
                {item.screens.map(s => <option key={s.file} value={s.file}>{t(s.label)}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="hidden lg:block">
          <div role="group" aria-label={t("Screen groups")} className="mb-4 flex flex-wrap gap-x-4 border-b border-rule">
            {groups.map(item => (
              <button type="button" key={item.name} aria-pressed={item === group}
                onClick={() => setIndex(screens.indexOf(item.screens[0]))}
                className="min-h-11 border-b-2 border-transparent text-sm text-muted hover:text-ink aria-pressed:border-accent aria-pressed:text-accent">
                {t(item.name)}
              </button>
            ))}
          </div>
          <div role="group" aria-label={t(group.name)} className="space-y-2">
            {group.screens.map(s => (
              <button type="button" key={s.file} aria-controls="studio-preview" aria-pressed={s === screen}
                onClick={() => setIndex(screens.indexOf(s))}
                className="flex w-full items-center gap-3 rounded-lg border border-line p-2 text-left text-sm font-medium hover:border-accent aria-pressed:border-accent aria-pressed:bg-tint">
                <img src={path(s.file)} width={84} height={56} loading="lazy" alt="" className="h-14 w-[84px] rounded bg-raised object-contain" />
                {t(s.label)}
              </button>
            ))}
          </div>
        </div>
        <figure id="studio-preview" className="min-w-0">
          <ImageLink href={path(screen.file)} slides={gallery} aria-label={t("Open full size") + " · " + t(screen.label)}
            className={`group relative flex cursor-zoom-in justify-center overflow-hidden rounded-xl border border-rule bg-raised ${
              screen.file === "phone" || screen.file === "account-demo" ? "aspect-[4/5] sm:aspect-[3/2]" : "aspect-[3/2]"
            }`}>
            <img key={screen.file} src={path(screen.file)} alt={t(screen.label) + " · LumaBooth"}
              className="h-full w-full object-contain" loading="lazy" />
            <span className="absolute right-3 top-3 rounded-lg bg-canvas/90 p-2 group-hover:text-accent"><Maximize2 size={18} aria-hidden /></span>
          </ImageLink>
          <figcaption>
            <div className="mt-3 flex items-center justify-between gap-2">
              <h3 className="font-semibold">{t(screen.label)}</h3>
              <div className="flex shrink-0 items-center text-sm tabular-nums">
                <button type="button" aria-label={t("Previous image")} className="grid size-11 place-items-center rounded-lg hover:bg-raised" onClick={() => move(-1)}><ChevronLeft size={19} /></button>
                {index + 1} / {screens.length}
                <button type="button" aria-label={t("Next image")} className="grid size-11 place-items-center rounded-lg hover:bg-raised" onClick={() => move(1)}><ChevronRight size={19} /></button>
              </div>
            </div>
            <p aria-live="polite" className="text-sm leading-relaxed text-copy">{t(screen.caption)}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
