# KOI KOI — sushi por rodadas

## Origem
Baseado na arquitetura do projeto de referência (`../sdw/novo`, MOOT/BRASA burger): Next.js 16 + React 19, GSAP
(ScrollTrigger, SplitText, MotionPath, Inertia, CustomEase), Lenis, transições de rota, carrinho persistente e pedido
por WhatsApp. Nenhum layout, texto, imagem ou ícone foi copiado — só a espinha técnica.

## Conceito
**Hanafuda + rodízio.** Hanafuda são as cartas de flores japonesas; *koi-koi* é o jogo jogado com elas, e "koi-koi!"
é o grito de quem decide continuar a rodada. No Brasil, sushi é rodada atrás de rodada. A marca une as duas coisas:
cada peça é uma carta, cada pedido é uma rodada, e o bordão é **"Mais uma?"**.

## Paleta (tintas de carta)
| token | hex | uso |
|---|---|---|
| shu (vermelhão) | `#E5412D` | sol, carimbo, ação |
| sumi (nanquim) | `#15110F` | fundos dramáticos, texto |
| washi (papel de arroz) | `#F2E9D8` | leitura, cartas |
| ai (índigo) | `#1E2B4A` | profundidade, anatomia |
| kin (mostarda) | `#E9B44C` | destaque, preços |
| matsu (pinheiro) | `#2D5B45` | detalhes de naipe |
| sakura (salmão claro) | `#F2A7A0` | acentos suaves |

## Tipografia
Dela Gothic One (display gordo, com glifos japoneses) · Instrument Serif itálico (acentos editoriais) ·
Schibsted Grotesk (texto). Raio: cartas 14px, botões pill, carimbos quadrados.

## Linguagem gráfica
Sol vermelho, ondas seigaiha, flores de naipe (sakura, pinheiro, bordo, lua), carimbo hanko, moldura de carta com
filete duplo, pratos de esteira com borda colorida por naipe, kana vertical como textura.

## Motion
- Preloader: contador em kanji, pincel desenha o sol, carimbo cai e a tela abre como shoji.
- Transição de rota: duas portas shoji fecham, carimbo, abrem.
- Cursor: hashi (pauzinhos) que abrem sobre links e pinçam no clique.
- Hero: sol respirando, peças orbitando com parallax de mouse, letras com SplitText, selo arrastável com inércia.
- Esteira (kaiten): seção fixada; o scroll move a esteira horizontalmente.
- Anatomia do uramaki: anéis desenhados por scroll com legendas.
- Mão de cartas: cartas abrem em leque e viram em 3D.
- Adicionar ao pedido: a peça voa em arco (MotionPath) até a sacola.
- Monte sua rodada: peças caem com quique sobre a tábua.
- `prefers-reduced-motion` e toggle manual desligam tudo, conteúdo sempre visível.
