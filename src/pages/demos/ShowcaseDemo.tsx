import { useEffect, useState, type CSSProperties } from "react";
import { QRCodeSVG } from "qrcode.react";
import { PageMeta } from "../../lib/PageMeta";
import type { DemoConfig } from "./demoConfig";

// Accent palettes scoped to these demo pages only (inspired by the supplied artwork).
const THEMES: Record<string, CSSProperties> = {
  "black-gold": { "--sc-accent": "#c99a2e", "--sc-ink": "#141414", "--sc-soft": "#f6efdc" } as CSSProperties,
  festive: { "--sc-accent": "#0f6b3a", "--sc-ink": "#8e1b24", "--sc-soft": "#eef6ef", "--sc-gold": "#c99a2e" } as CSSProperties,
};

export default function ShowcaseDemo({ demo, phone }: { demo: DemoConfig; phone: boolean }) {
  const sc = demo.showcase!;
  const [loaded, setLoaded] = useState(false);

  // Countdown starts only once the artwork is visible.
  useEffect(() => {
    if (!phone || !loaded) return;
    const t = window.setTimeout(() => window.location.replace(demo.destinationUrl), demo.redirectDelayMs ?? 3000);
    return () => window.clearTimeout(t);
  }, [phone, loaded, demo]);

  const launch = () => window.location.assign(demo.destinationUrl);
  const festive = sc.theme === "festive";
  const bar = (
    <div className="flex h-1.5 w-16 overflow-hidden rounded-full" aria-hidden="true">
      <span className="flex-1" style={{ background: "var(--sc-accent)" }} />
      <span className="flex-1" style={{ background: festive ? "var(--sc-gold)" : "var(--sc-ink)" }} />
      {festive && <span className="flex-1" style={{ background: "var(--sc-ink)" }} />}
    </div>
  );
  const titles = (
    <>
      <img src="/smartsense-atomic-icon.png" alt="SmartSense Technologies" width={36} height={36} className="h-9 w-9" />
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--sc-accent)" }}>{demo.eyebrow}</p>
      <h1 className="mt-1 text-3xl font-extrabold leading-tight md:text-5xl" style={{ color: "var(--sc-ink)" }}>{demo.heading}</h1>
      <p className="mt-1 text-lg font-semibold text-foreground md:text-2xl">{sc.subheading}</p>
      <div className="mt-3">{bar}</div>
    </>
  );
  const art = (cls: string) => (
    <img
      src={sc.artwork.src}
      alt={sc.artwork.alt}
      width={sc.artwork.width}
      height={sc.artwork.height}
      onLoad={() => setLoaded(true)}
      ref={(el) => { if (el?.complete && el.naturalWidth) setLoaded(true); }}
      className={`h-auto rounded-2xl object-contain shadow-xl ring-2 ${cls}`}
      style={{ "--tw-ring-color": "var(--sc-accent)" } as CSSProperties}
    />
  );
  const credits = (
    <div className="text-xs leading-relaxed">
      <p className="font-semibold text-foreground">{sc.attribution}</p>
      <p className="mt-1 text-muted-foreground">{sc.disclaimer}</p>
    </div>
  );

  return (
    <>
      <PageMeta title={demo.pageTitle!} description={demo.metaDescription!} robots="noindex, nofollow" />
      <section className="bg-background" style={THEMES[sc.theme]}>
        <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, var(--sc-accent), var(--sc-gold, var(--sc-ink)), var(--sc-ink))" }} />
        {phone ? (
          <div className="mx-auto flex max-w-md flex-col items-center px-4 py-4 text-center">
            {titles}
            {art("mt-4 w-auto max-h-[40svh]")}
            <div className="mt-3">{credits}</div>
            <div className="mt-3 w-full rounded-xl border p-3" style={{ background: "var(--sc-soft)" }}>
              <div className="flex items-center justify-center gap-3" role="status" aria-live="polite">
                <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-border" style={{ borderTopColor: "var(--sc-accent)" }} />
                <span className="text-sm font-medium text-foreground">Opening your interactive experience…</span>
              </div>
              <button
                type="button"
                onClick={launch}
                className="mt-3 inline-flex w-full items-center justify-center rounded-md px-6 py-3 text-sm font-semibold text-background hover:opacity-90"
                style={{ background: "var(--sc-ink)" }}
              >
                Launch Experience
              </button>
            </div>
          </div>
        ) : (
          <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 px-6 py-6 md:grid-cols-2 md:gap-14">
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              {titles}
              {art("mt-5 w-auto max-w-full max-h-[50svh]")}
            </div>
            <div className="flex flex-col items-center text-center">
              <p className="max-w-md text-base text-muted-foreground md:text-lg">{demo.desktopIntro}</p>
              <p className="mt-6 text-lg font-semibold text-foreground md:text-xl">Scan with your mobile phone to launch the experience.</p>
              <div className="mt-5 rounded-2xl bg-card p-4 shadow-xl ring-2" style={{ "--tw-ring-color": "var(--sc-accent)" } as CSSProperties}>
                <QRCodeSVG
                  value={demo.publicUrl}
                  size={256}
                  level="M"
                  marginSize={4}
                  bgColor="#ffffff"
                  fgColor="#000000"
                  title="QR code to open the experience on your phone"
                  className="h-[220px] w-[220px] lg:h-[256px] lg:w-[256px]"
                />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Open your phone camera and scan the QR code to continue.</p>
              <div className="mt-6 max-w-md">{credits}</div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
