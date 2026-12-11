import { Mic } from "lucide-react";
import { PageMeta } from "../../lib/PageMeta";
import type { DemoConfig } from "./demoConfig";

// Decorative only — never tied to the microphone. This page requests no device permissions.
function VoiceGraphic() {
  const bars = [8, 16, 26, 14, 30, 18, 10, 22, 12, 20, 8];
  return (
    <div className="flex shrink-0 items-center gap-2 pt-1 md:gap-3 md:pt-3" aria-hidden="true">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
        <Mic className="h-5 w-5" />
      </span>
      <div className="hidden h-8 items-center gap-1 min-[400px]:flex">
        {bars.map((h, i) => (
          <span key={i} className="w-1 rounded-full bg-cyan/70" style={{ height: h }} />
        ))}
      </div>
    </div>
  );
}

// Bilingual language-testing layout: explicit launch in a new tab, no auto redirect, no QR, no data collection.
export default function LanguageTestDemo({ demo }: { demo: DemoConfig }) {
  const t = demo.languageTest!;
  const lang = t.languageCode;

  return (
    <>
      <PageMeta title={demo.pageTitle!} description={demo.metaDescription} ogTitle={demo.pageTitle} ogDescription={demo.metaDescription} robots="noindex, nofollow" />
      <section className="relative bg-gradient-to-b from-slate-50 to-white">
        <div className="h-1 w-full bg-gradient-to-r from-primary to-cyan" aria-hidden="true" />
        <div className="mx-auto grid max-w-md gap-6 container-px py-4 md:max-w-5xl md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12 md:py-12">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan">{demo.eyebrow}</p>
                <h1 className="mt-1 whitespace-nowrap text-3xl font-bold leading-tight text-primary md:text-4xl">{demo.heading}</h1>
              </div>
              <VoiceGraphic />
            </div>
            <p lang={lang} className="mt-2 text-xl font-semibold leading-snug text-primary md:text-2xl">{t.tagline.local}</p>
            <p className="mt-0.5 text-sm text-muted-foreground md:text-base">{t.tagline.english}</p>

            <p lang={lang} className="mt-3 text-base font-medium leading-snug text-primary/90 md:leading-relaxed">{t.intro.local}</p>
            <p className="mt-1 text-sm leading-snug text-muted-foreground md:leading-relaxed">{t.intro.english}</p>

            <div className="mt-4 rounded-xl border-l-4 border-cyan bg-amber-50 px-4 py-3 text-primary" role="note">
              <p lang={lang} className="whitespace-pre-line text-sm font-medium leading-snug md:leading-relaxed">{t.disclosure.local}</p>
              <p className="mt-2 whitespace-pre-line text-[13px] leading-snug text-primary/80 md:leading-relaxed">{t.disclosure.english}</p>
            </div>

            <div className="mt-4">
              <a
                href={demo.destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-6 py-4 text-primary-foreground shadow-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan md:w-auto md:inline-flex md:px-10"
              >
                <Mic className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span lang={lang} className="block text-lg font-bold">{t.launch.local}</span>
                  <span className="block text-sm font-medium opacity-85">{t.launch.english}</span>
                </span>
              </a>
              <p className="mt-3 text-xs text-muted-foreground">{t.microphoneNote}</p>
            </div>

            {t.topics && (
              <div className="mt-6 border-t border-primary/10 pt-5">
                <h2 lang={lang} className="text-base font-bold text-primary">{t.topics.heading.local}</h2>
                <p className="text-sm text-muted-foreground">{t.topics.heading.english}</p>
                <ul className="mt-3 space-y-2">
                  {t.topics.items.map((q) => (
                    <li key={q.english} className="flex gap-2">
                      <span className="text-cyan" aria-hidden="true">•</span>
                      <span>
                        <span lang={lang} className="block text-sm font-medium leading-snug text-primary/90">{q.local}</span>
                        <span className="block text-[13px] leading-snug text-muted-foreground">{q.english}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {t.switchingNote && (
              <div className="mt-4">
                <p lang={lang} className="text-sm font-medium leading-relaxed text-primary/90">{t.switchingNote.local}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{t.switchingNote.english}</p>
              </div>
            )}
          </div>

          <div>
            <div className="rounded-xl border border-primary/10 bg-white p-5 shadow-sm">
              <h2 lang={lang} className="text-lg font-bold text-primary">{t.feedback.heading.local}</h2>
              <p className="text-sm text-muted-foreground">{t.feedback.heading.english}</p>
              <p lang={lang} className="mt-3 text-base font-medium leading-relaxed text-primary/90">{t.feedback.instructions.local}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.feedback.instructions.english}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-cyan">{t.feedback.guidanceLabel}</p>
              <ul className="mt-2 space-y-1.5 text-sm text-primary/80">
                {t.feedback.guidance.map((g) => (
                  <li key={g.english} className="flex gap-2">
                    <span className="text-cyan" aria-hidden="true">•</span>
                    <span>
                      {g.local && <span lang={lang} className="block font-medium text-primary/90">{g.local}</span>}
                      <span className="block">{g.english}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-sm font-medium text-primary/80" role="note">{t.privacyReminder}</p>
            <p className="mt-5 text-xs font-semibold text-primary/70">{t.attribution}</p>
            <p className="mt-1 text-[11px] font-medium text-muted-foreground">{t.technologyAttribution}</p>
          </div>
        </div>
      </section>
    </>
  );
}
