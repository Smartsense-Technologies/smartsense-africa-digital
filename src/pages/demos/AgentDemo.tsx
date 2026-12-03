import { QRCodeSVG } from "qrcode.react";
import { Mic, Video, MessageCircleQuestion } from "lucide-react";
import { PageMeta } from "../../lib/PageMeta";
import type { DemoConfig } from "./demoConfig";

// Ministry-inspired green accent, scoped to agent demo pages only.
const GREEN = "#0f7a4a";

// Decorative only — never tied to the microphone.
function Waveform() {
  const bars = [6, 14, 22, 12, 26, 16, 8, 20, 10, 18, 6];
  return (
    <div className="flex h-7 items-end gap-1" aria-hidden="true">
      {bars.map((h, i) => (
        <span key={i} className="w-1 rounded-full bg-cyan/70" style={{ height: h }} />
      ))}
    </div>
  );
}

export default function AgentDemo({ demo }: { demo: DemoConfig }) {
  const a = demo.agent!;
  const voice = a.kind === "voice";
  const Icon = voice ? Mic : Video;
  const launch = () => window.location.assign(demo.destinationUrl);

  const badge = (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
      style={{ borderColor: `${GREEN}55`, color: GREEN, background: `${GREEN}0d` }}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {voice ? "Voice conversation" : "Face-to-face video conversation"}
    </span>
  );

  const photo = (cls: string) => (
    <div className={`relative ${cls}`}>
      <img
        src={a.photo.src}
        alt={a.photo.alt}
        width={408}
        height={408}
        className="aspect-square w-full rounded-2xl object-cover object-top shadow-xl ring-1 ring-primary/10"
      />
      <span
        className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-primary/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur"
        aria-hidden="true"
      >
        <Icon className="h-3.5 w-3.5 text-cyan" /> {voice ? "AI Voice" : "AI Visual"}
      </span>
    </div>
  );

  const person = (
    <div>
      <p className="text-lg font-bold text-primary">{a.personName}</p>
      <p className="text-sm text-muted-foreground">{a.personRole}</p>
    </div>
  );

  const disclaimer = (
    <div className="rounded-xl border-l-4 bg-amber-50 p-4 text-sm leading-relaxed text-primary" style={{ borderColor: GREEN }} role="note">
      {a.disclaimers.map((d, i) => (
        <p key={i} className={i ? "mt-2" : "font-medium"}>{d}</p>
      ))}
    </div>
  );

  const launchBlock = (
    <div>
      <button
        type="button"
        onClick={launch}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-md hover:opacity-90 sm:w-auto"
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
        {demo.launchLabel}
      </button>
      <p className="mt-3 text-xs text-muted-foreground">Your browser may request microphone permission to enable your conversation.</p>
    </div>
  );

  const description = (
    <>
      {a.topic && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: GREEN }}>Featured discussion topic</p>
          <p className="mt-1 text-lg font-semibold text-primary">{a.topic}</p>
        </div>
      )}
      <p className="mt-3 text-base font-medium text-primary/90">{a.contextNote}</p>
      {a.instruction && <p className="mt-2 text-sm text-muted-foreground">{a.instruction}</p>}
      {voice && <div className="mt-3"><Waveform /></div>}
    </>
  );

  const starters = a.starters ? (
    <div className="rounded-xl border border-primary/10 bg-white p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-primary">
        <MessageCircleQuestion className="h-4 w-4" style={{ color: GREEN }} aria-hidden="true" /> What could you ask?
      </p>
      <ul className="mt-2 space-y-1.5 text-sm text-primary/80">
        {a.starters.map((q) => (
          <li key={q} className="flex gap-2"><span style={{ color: GREEN }} aria-hidden="true">•</span>{q}</li>
        ))}
      </ul>
    </div>
  ) : null;

  const titles = (
    <>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{demo.eyebrow}</p>
      <h1 className="mt-2 text-3xl font-bold leading-tight text-primary md:text-5xl">{demo.heading}</h1>
      <p className="mt-1 text-xl font-semibold md:text-2xl" style={{ color: GREEN }}>{demo.subheading}</p>
    </>
  );

  const logo = (
    <div className="flex items-center gap-2">
      <img src="/smartsense-atomic-icon.png" alt="" width={32} height={32} className="h-8 w-8" />
      <span className="text-sm font-semibold text-primary">SmartSense Technologies</span>
    </div>
  );

  return (
    <>
      <PageMeta title={demo.pageTitle!} description={demo.metaDescription} ogTitle={demo.pageTitle} ogDescription={demo.metaDescription} robots="noindex, nofollow" />
      <section className="relative bg-gradient-to-b from-slate-50 to-white">
        <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, var(--primary), ${GREEN})` }} aria-hidden="true" />
        {/* Mobile */}
        <div className="mx-auto max-w-md container-px py-6 md:hidden">
          {logo}
          <div className="mt-4">{titles}</div>
          <div className="mt-4 flex items-start gap-4">
            {photo("w-40 shrink-0")}
            <div className="pt-1">{person}<div className="mt-3">{badge}</div></div>
          </div>
          {description}
          <div className="mt-4">{disclaimer}</div>
          <div className="mt-4">{launchBlock}</div>
          {starters && <div className="mt-5">{starters}</div>}
          <p className="mt-5 text-xs font-semibold text-primary/70">{a.attribution}</p>
          {a.technologyAttribution && (
            <p className="mt-1 text-[11px] font-medium text-muted-foreground">{a.technologyAttribution}</p>
          )}
        </div>
        {/* Desktop / tablet */}
        <div className="mx-auto hidden max-w-6xl gap-12 container-px py-12 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            {logo}
            {photo("mt-6 w-full max-w-sm")}
            <div className="mt-4">{person}</div>
            <div className="mt-3">{badge}</div>
          </div>
          <div>
            {titles}
            {description}
            {starters && <div className="mt-5">{starters}</div>}
            <div className="mt-5">{disclaimer}</div>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
              {launchBlock}
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white p-2 shadow ring-1 ring-primary/10">
                  <QRCodeSVG value={demo.publicUrl} size={96} level="M" marginSize={2} bgColor="#ffffff" fgColor="#000000" title="QR code to continue on your phone" />
                </div>
                <p className="max-w-[9rem] text-xs text-muted-foreground">Prefer to continue on your phone? Scan here.</p>
              </div>
            </div>
            <p className="mt-6 text-xs font-semibold text-primary/70">{a.attribution}</p>
            {a.technologyAttribution && (
              <p className="mt-1 text-[11px] font-medium text-muted-foreground">{a.technologyAttribution}</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
