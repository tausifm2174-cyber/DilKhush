import Link from "next/link";
import { BRAND_NAME, TAGLINE } from "@/lib/brand";

const STEPS = [
  {
    number: "01",
    title: "Choose the moment",
    description:
      "Pick a celebration theme made for the occasion, starting with heartfelt birthday surprises.",
  },
  {
    number: "02",
    title: "Add your personal bits",
    description:
      "Drop in their name, a few favourite photos, and the little memories only you two share.",
  },
  {
    number: "03",
    title: "Preview it",
    description:
      "Watch the animated, scene-by-scene surprise inside a phone frame for free before unlocking.",
  },
  {
    number: "04",
    title: "Share the link",
    description:
      "Pay once to unlock your private link and send it straight to their phone on WhatsApp or text.",
  },
] as const;

export const metadata={
 openGraph:{title:BRAND_NAME,description:TAGLINE,type:"website"},
 twitter:{card:"summary",title:BRAND_NAME,description:TAGLINE}
};
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-blush text-plum">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-50 border-b border-rose-light/40 bg-blush/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="font-serif text-xl font-bold tracking-tight text-plum sm:text-2xl"
          >
            {BRAND_NAME}
          </Link>
          <Link
            href="/create/birthday"
            className="rounded-full bg-rose-dark px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose"
          >
            Create a Surprise
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-5xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pb-24 sm:pt-24">
          <div className="mx-auto max-w-2xl">
            <span className="inline-block rounded-full border border-rose-light bg-blush-soft px-3.5 py-1 text-xs font-medium tracking-wide text-rose-dark">
              Personalised Surprise Cards
            </span>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight text-plum sm:text-5xl md:text-6xl">
              {TAGLINE}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-plum-muted sm:text-lg">
              Craft an animated, scene-by-scene surprise card with your own
              photos and words, and share it through a private link made for
              their phone.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/create/birthday"
                className="w-full rounded-full bg-rose-dark px-7 py-3.5 text-center text-base font-semibold text-white shadow-sm transition-colors hover:bg-rose-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose sm:w-auto"
              >
                Create a Surprise
              </Link>
              <a
                href="#how-it-works"
                className="w-full rounded-full border border-rose-light bg-white/70 px-7 py-3.5 text-center text-base font-semibold text-plum transition-colors hover:bg-blush-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose sm:w-auto"
              >
                How it works
              </a>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="border-t border-rose-light/30 bg-blush-soft/60 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-plum sm:text-3xl">
                How it works
              </h2>
              <p className="mt-2 text-sm text-plum-muted sm:text-base">
                Four simple steps from a blank card to a big smile.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {STEPS.map((step) => (
                <article
                  key={step.number}
                  className="flex flex-col rounded-2xl border border-rose-light/50 bg-white/85 p-5 shadow-xs transition-shadow hover:shadow-sm"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blush-soft font-serif text-sm font-semibold text-rose-dark">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-plum">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-plum-muted">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-rose-light/40 bg-blush">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-plum-muted sm:flex-row sm:px-6">
          <p className="font-serif text-base font-semibold text-plum">
            {BRAND_NAME}
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <Link
              href="/privacy"
              className="transition-colors hover:text-rose-dark"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-rose-dark"
            >
              Terms
            </Link>
            <Link
              href="/refund"
              className="transition-colors hover:text-rose-dark"
            >
              Refund
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

