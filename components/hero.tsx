import { Container, Button } from "./ui";
import { HeroVideo } from "./hero-video";
import { ScheduleLink } from "./schedule-link";
import { site } from "@/content/site";

/**
 * Home hero. Full-bleed video under a burgundy-to-transparent scrim, with the
 * headline set lowercase and large to echo the wordmark.
 *
 * The scrim runs bottom-heavy so type sits on the darkest part of the frame no
 * matter what the video is showing at that moment.
 *
 * The schedule panel sits beside the headline on large screens and beneath it
 * on small ones, so the first thing above the fold answers both "who is this"
 * and "where can I actually find them".
 */
export function Hero() {
  return (
    <section className="on-burgundy relative isolate flex min-h-[clamp(560px,82svh,860px)] items-end overflow-hidden bg-burgundy">
      <HeroVideo
        src="/videos/chocolate-pour.mp4"
        poster="/images/crepes/chocolate-pour-poster.jpg"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-burgundy via-burgundy/85 to-burgundy/40"
      />

      <Container className="pb-16 pt-32 sm:pb-20 lg:pb-28">
        <div className="flex flex-col gap-10 text-cream lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-3xl lg:max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold sm:text-sm">
              {site.descriptor}
            </p>

            <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl">{site.tagline}</h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">
              {site.positioning}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              {/* Cream, not poppy: poppy and burgundy are the same value, so a
                  poppy button disappears into this scrim. */}
              <Button href="/book" variant="cream">
                Book an Event
              </Button>
              <Button href="/menu" variant="cream-outline">
                See the Menu
              </Button>
            </div>
          </div>

          <div className="w-full lg:w-[23rem] lg:shrink-0">
            <ScheduleLink />
          </div>
        </div>
      </Container>
    </section>
  );
}
