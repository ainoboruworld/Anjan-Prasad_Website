import { HeroSlideshow } from "./HeroSlideshow";
import { defaultSlide, type HeroSlide } from "@/lib/data/heroSlides";
import type { PageSection } from "@/lib/sanity";

/**
 * Home hero: the opening statement and Anjan's portrait on the soft-blue
 * arch. Slide 1 is this section; extra slides added in the Studio (Home hero
 * text slides or banners) rotate behind it. With none, only the hero shows.
 */
export function Hero({
  sec = {} as PageSection,
  slides = [],
  banners = [],
}: {
  sec?: PageSection;
  /** Optional composed text slides from the Studio (Home hero text slides). */
  slides?: HeroSlide[];
  /** Full-image banners from the Studio (Home hero banners). */
  banners?: HeroSlide[];
}) {
  if (sec?.hidden) return null;
  // With no extra slides in Sanity this is the single hero; the slideshow appears only when slides are added in the Studio.
  return <HeroSlideshow slides={[defaultSlide(sec), ...banners, ...slides]} />;
}
