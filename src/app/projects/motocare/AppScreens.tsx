"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const groups = [
  {
    name: "Getting started",
    screens: [
      { file: "02-home", label: "Home", caption: "The home screen puts Panggil Montir within reach and shows the active motorcycle alongside everyday maintenance shortcuts." },
      { file: "01-login", label: "Sign in", caption: "The sign-in screen identifies the service area and provides separate demo entry points for riders, mechanics and admins." },
    ],
  },
  {
    name: "Roadside assistance",
    screens: [
      { file: "03-request", label: "Describe the problem", caption: "A rider selects Mesin Mogok for a stalled engine, describes the starter sound and checks the pickup address." },
      { file: "04-review", label: "Confirm pickup", caption: "A confirmation sheet brings the pickup landmark, motorcycle and fault description together for one last check before sending." },
      { file: "05-service-status", label: "Assigned mechanic", caption: "The request shows the assigned demo mechanic, their workshop and the route to the rider. The initial simulated estimate is four minutes." },
      { file: "06-tracking-card", label: "Follow the trip", caption: "Later in the same simulation, the map shows the mechanic closer to the pickup point. The estimate updates to two minutes." },
    ],
  },
  {
    name: "Everyday care",
    screens: [
      { file: "07-garage", label: "My motorcycle", caption: "A motorcycle record keeps the odometer, service history and reminders together. Here the rider is looking at a Honda Vario 125." },
      { file: "08-service-history", label: "Service history & costs", caption: "The sample oil-change entry records the date, odometer and cost. The total above it shows how much the rider has spent on servicing." },
      { file: "09-reminders", label: "Maintenance reminders", caption: "An oil-change reminder supports both a date and an odometer target, so the rider can check how soon maintenance is due." },
      { file: "10-workshops", label: "Find a workshop", caption: "Riders can search by workshop name or address and narrow the sample directory to Lhokseumawe or North Aceh." },
      { file: "11-tutorials", label: "Care tutorials", caption: "Guides are searchable by task and grouped by topics such as oil changes, brakes and tyres." },
    ],
  },
];

const allScreens = groups.flatMap((group) => group.screens);

export function AppScreens() {
  const [selected, setSelected] = useState(allScreens[0]);
  const imagePath = `/motocare/${selected.file}.webp`;

  return (
    <section id="app-screens" aria-labelledby="screens-title" className="scroll-mt-6 border-t border-[#303239] py-10 sm:py-14">
      <h2 id="screens-title" className="text-3xl font-semibold tracking-tight">Inside the Flutter app</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-[#B4B7BE]">
        These 11 screens were captured from the app running on localhost in mock mode.
        The records use sample data, and the mechanic’s movement and arrival times are simulated.
      </p>
      <div className="mt-7 grid gap-6 md:grid-cols-[minmax(17rem,0.85fr)_minmax(0,1.15fr)] md:gap-12">
        <div>
          <label htmlFor="screen-choice" className="block text-sm font-medium md:hidden">Choose a screen</label>
          <select
            id="screen-choice"
            value={selected.file}
            onChange={(event) => {
              const next = allScreens.find((screen) => screen.file === event.target.value);
              if (next) setSelected(next);
            }}
            className="mt-2 min-h-11 w-full rounded-md border border-[#45474D] bg-[#161719] px-3 text-base md:hidden"
          >
            {groups.map((group) => (
              <optgroup key={group.name} label={group.name}>
                {group.screens.map((screen) => <option key={screen.file} value={screen.file}>{screen.label}</option>)}
              </optgroup>
            ))}
          </select>
          <div className="hidden space-y-5 md:block">
            {groups.map((group) => (
              <fieldset key={group.name} className="min-w-0">
                <legend className="mb-2 text-sm font-semibold text-[#F7F6F2]">{group.name}</legend>
                <div className="flex flex-wrap gap-2">
                  {group.screens.map((screen) => (
                    <button
                      key={screen.file}
                      type="button"
                      aria-pressed={screen.file === selected.file}
                      aria-controls="motocare-screen-preview"
                      onClick={() => setSelected(screen)}
                      className="min-h-11 rounded-lg border border-[#35373D] px-3 text-left text-sm text-[#B4B7BE] hover:border-[#D2B48C] aria-pressed:border-[#D2B48C] aria-pressed:bg-[#D2B48C] aria-pressed:text-[#101112]"
                    >
                      {screen.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </div>
        <figure id="motocare-screen-preview" className="min-w-0">
          <div className="flex justify-center rounded-xl border border-[#294745] bg-[#102C2C] px-4 py-5 sm:py-6">
            <img key={selected.file} src={imagePath} alt={selected.label + " screen in the MotoCare app"} width={860} height={1864}
              className="h-auto w-full max-w-[17.5rem] rounded-2xl shadow-lg" />
          </div>
          <figcaption className="mt-4">
            <p aria-live="polite" className="max-w-prose text-sm leading-relaxed text-[#C3C5CA]">{selected.caption}</p>
            <a href={imagePath} className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm text-[#D2B48C] hover:underline">
              Open full-size screenshot <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
