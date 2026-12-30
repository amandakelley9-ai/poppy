import type { Metadata } from "next";
import { Container, Section, Eyebrow, Button } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { InstagramIcon } from "@/components/social-icons";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Find Us",
  description: `See where the Poppy Crêpes trailer is next across ${site.serviceArea}. We post our schedule on Instagram, ${site.social.instagramHandle}.`,
};

/**
 * The schedule is posted on Instagram and nowhere else. Dates are deliberately
 * not repeated here, where they would go stale.
 */
export default function FindUsPage() {
  return (
    <Section>
      <Container>
        <Reveal className="text-center">
          <Eyebrow>Find Us</Eyebrow>
          <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl">find us on instagram</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
            The trailer moves throughout {site.serviceArea}. We post our schedule and any
            day-of changes on Instagram, so check there before you head out.
          </p>
          <div className="mt-9">
            <Button href={site.social.instagram} className="gap-2">
              <InstagramIcon size={18} />
              See our schedule on Instagram
            </Button>
          </div>
          <p className="mt-4 text-sm text-ink/70">{site.social.instagramHandle}</p>
        </Reveal>

        <Reveal className="mx-auto mt-20 max-w-2xl rounded-[10px] bg-cream-deep px-8 py-14 text-center sm:px-12">
          <h2 className="text-3xl sm:text-4xl">want us at your event?</h2>
          <p className="mt-4 leading-relaxed text-ink/75">
            Tell us the date, the headcount and where you are.
          </p>
          <div className="mt-8">
            <Button href="/book" variant="burgundy-outline">
              Book an Event
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
