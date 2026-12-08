import type { Metadata } from "next";
import { RoundBuilder } from "@/components/round-builder";

export const metadata: Metadata = {
  title: "Monte sua rodada",
  description: "Monte sua própria tábua de sushi peça por peça e envie direto para o pedido.",
};

export default function RodadaPage() {
  return <RoundBuilder />;
}
