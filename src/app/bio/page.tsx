import type { Metadata } from "next";
import { BioView } from "@/components/bio-view";

export const metadata: Metadata = {
  title: "Links · @sushikaiso",
  description: "Sushi Kaisō — Peixe cortado na hora, arroz morno e a experiência que você merece, em casa!",
};

export default function BioPage() {
  return <BioView />;
}
