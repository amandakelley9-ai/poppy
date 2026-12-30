import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "./social-icons";
import { site } from "@/content/site";

/** Hero panel pointing to Instagram, the only place the schedule is posted. */
export function ScheduleLink() {
  return (
    <div className="rounded-[10px] border border-cream/25 bg-burgundy/40 p-5 backdrop-blur-sm sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">
        Find the trailer
      </p>
      <p className="mt-3 text-base leading-relaxed text-cream/85 sm:text-lg">
        We post where we&apos;ll be next on Instagram.
      </p>
      <a
        href={site.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-cream underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-gold"
      >
        <InstagramIcon size={18} />
        See our schedule
        <ArrowUpRight size={16} aria-hidden />
      </a>
    </div>
  );
}
