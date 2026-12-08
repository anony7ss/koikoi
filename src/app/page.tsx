import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Kaiten } from "@/components/home/kaiten";
import { Anatomy } from "@/components/home/anatomy";
import { Editorial } from "@/components/home/editorial";
import { Deck } from "@/components/home/deck";
import { Reviews } from "@/components/home/reviews";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Kaiten />
      <Anatomy />
      <Editorial />
      <Deck />
      <Reviews />
    </>
  );
}
