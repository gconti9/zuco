/* Logo principal "a volta", desenhado pelo Marcelo (marca/arquivos/logo/svg).
   Mesmos caminhos do arquivo oficial, separados por letra para a animação:
   o C é o U girado um quarto de volta; o O são duas metades que se fecham. */

type Props = {
  className?: string;
  animar?: boolean;
  titulo?: string;
};

export function Logo({ className, animar = false, titulo = "Zuco Tecnologia" }: Props) {
  return (
    <svg
      viewBox="0 0 442 100"
      className={`${className ?? ""} ${animar ? "logo-anima" : ""}`}
      role="img"
      aria-label={titulo}
      fill="currentColor"
    >
      <path d="M0,0L100,0L100,26L40,74L100,74L100,100L0,100L0,74L60,26L0,26Z" />
      <path d="M114,0L114,50C114,77.61 136.39,100 164,100C191.61,100 214,77.61 214,50L214,0L188,0L188,50C188,63.25 177.25,74 164,74C150.75,74 140,63.25 140,50L140,0Z" />
      <path
        className="peca peca-c"
        d="M328,0L278,0C250.39,0 228,22.39 228,50C228,77.61 250.39,100 278,100L328,100L328,74L278,74C264.75,74 254,63.25 254,50C254,36.75 264.75,26 278,26L328,26Z"
      />
      <path className="peca peca-o-esq" d="M392,0A50,50 0 0 0 392,100L392,74A24,24 0 0 1 392,26Z" />
      <path className="peca peca-o-dir" d="M392,0A50,50 0 0 1 392,100L392,74A24,24 0 0 0 392,26Z" />
    </svg>
  );
}

/* A peça sozinha nas três posições, para "Como trabalhamos". */
const U = "M0,0L0,50C0,77.61 22.39,100 50,100C77.61,100 100,77.61 100,50L100,0L74,0L74,50C74,63.25 63.25,74 50,74C36.75,74 26,63.25 26,50L26,0Z";

export function PecaAberta({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
      <path d={U} />
    </svg>
  );
}

export function PecaGira({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
      <path className="peca gira-scroll" d={U} />
    </svg>
  );
}

export function PecaFecha({ className }: { className?: string }) {
  return (
    <svg viewBox="-30 0 160 100" className={className} aria-hidden="true" fill="currentColor">
      <path className="peca fecha-esq-scroll" d="M50,0A50,50 0 0 0 50,100L50,74A24,24 0 0 1 50,26Z" />
      <path className="peca fecha-dir-scroll" d="M50,0A50,50 0 0 1 50,100L50,74A24,24 0 0 0 50,26Z" />
    </svg>
  );
}
