import { TransitionLink } from "@/providers/transition-provider";
import { Hanko } from "@/components/art";

export default function NotFound() {
  return (
    <section className="page-shell not-found" data-nav="dark" data-theme-color="#FFFFFF">
      <Hanko className="nf-hanko" label={["迷", "子", "札", "無"]} />
      <h1 className="page-title">Carta fora do baralho</h1>
      <p className="page-lead">Essa página não existe, mas a próxima rodada está logo ali.</p>
      <TransitionLink href="/" className="pill pill-shu pill-big">Voltar para o início</TransitionLink>
    </section>
  );
}
