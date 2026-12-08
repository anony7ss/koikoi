import type { Metadata } from "next";
import { AboutView } from "@/components/about-view";

export const metadata: Metadata = {
  title: "A Kaisō",
  description: "O manifesto da Sushi Kaisō: peixe cortado na hora, arroz morno e combinações autorais.",
};

export default function SobrePage() {
  return <AboutView />;
}
