import { createFileRoute } from "@tanstack/react-router";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { Logo } from "@/components/Logo";
import { FormContato } from "@/components/FormContato";
import { Cursor, Decifra, Relogio, useMovimento, useProgresso } from "@/components/motion";
import { linkWhatsApp } from "@/config";
import { midia } from "@/midia";
import { resumoProjetos } from "@/resumo-projetos";

const TITULO = "Zuco Tecnologia | Sistemas, aplicativos e automação em Ilhéus";
const DESCRICAO =
  "Sistemas sob medida, aplicativos e automação com IA para empresas do Sul da Bahia. Do problema ao pronto, com prazo e em português claro.";

const DESCRICAO_CURTA =
  "Sistemas, aplicativos e automação para empresas do Sul da Bahia. Do problema ao pronto.";

/* Fonte única dos metadados do site: título, descrição, og e twitter saem daqui. */
export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: "Zuco Tecnologia" },
      { property: "og:description", content: DESCRICAO_CURTA },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Zuco Tecnologia" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Zuco Tecnologia" },
      { name: "twitter:description", content: DESCRICAO_CURTA },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Inicio,
});

const CONTATO = "Conte seu problema";
const container = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";
/* Respiro vertical único de todas as seções. */
const respiro = "py-24 md:py-36";
const i = (n: number) => ({ "--i": n }) as CSSProperties;
const dois = (n: number) => String(n).padStart(2, "0");

/* Fonte única das seções: o menu, os rótulos "// 0N · nome" e os href saem daqui. */
const secoes = [
  { id: "manifesto", rotulo: "manifesto", n: 1 },
  { id: "projetos", rotulo: "projetos", n: 2 },
  { id: "metodo", rotulo: "método", n: 3 },
  { id: "diagnostico", rotulo: "diagnóstico", n: 4 },
  { id: "socios", rotulo: "sócios", n: 5 },
  { id: "contato", rotulo: "contato", n: 6 },
] as const;

type SecaoId = (typeof secoes)[number]["id"];

/* No menu entram as seções com link; o manifesto abre a página e o contato é o botão. */
const linksMenu = secoes.filter((s) => s.id !== "manifesto" && s.id !== "contato");

const tons = { manga: "text-manga", mar: "text-mar", petroleo: "text-petroleo" };

function Rotulo({ id, tom = "manga" }: { id: SecaoId; tom?: keyof typeof tons }) {
  const s = secoes.find((item) => item.id === id);
  if (!s) return null;
  return (
    <p data-reveal className={`t-rotulo ${tons[tom]}`}>
      <span aria-hidden="true">// {dois(s.n)} · </span>
      {s.rotulo}
    </p>
  );
}

/* Cabeçalho padrão de seção: rótulo → título → apoio, em 8/4 a partir do tablet. */
function Cabecalho({
  id,
  tom,
  titulo,
  children,
}: {
  id: SecaoId;
  tom: keyof typeof tons;
  titulo: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <Rotulo id={id} tom={tom} />
      <div className="mt-5 grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
        <h2 id={`${id}-titulo`} data-reveal className="t-secao md:col-span-8">
          {titulo}
        </h2>
        <div className="flex flex-col gap-4 md:col-span-4 md:pb-3">{children}</div>
      </div>
    </div>
  );
}

function Inicio() {
  const raiz = useRef<HTMLDivElement>(null);
  useMovimento(raiz);

  return (
    <div ref={raiz}>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-[10px] focus:bg-manga focus:px-4 focus:py-3 focus:text-petroleo"
      >
        Pular para o conteúdo
      </a>
      <Cortina />
      <Cursor />
      <Menu />
      <main id="conteudo">
        <Abertura />
        <Faixa />
        <Manifesto />
        <Projetos />
        <Metodo />
        <Diagnostico />
        <Socios />
        <Contato />
      </main>
      <Rodape />
    </div>
  );
}

/* ---------- Abertura: o logo se monta e a cortina sobe ---------- */

function Cortina() {
  return (
    <div className="cortina" aria-hidden="true">
      <div className="flex w-[min(60vw,420px)] flex-col gap-6 text-manga">
        <Logo animar className="w-full" titulo="" />
        <span className="cortina-linha block h-[3px] bg-manga" />
        <span className="font-mono text-xs text-nevoa/60">iniciando zuco.sys</span>
      </div>
    </div>
  );
}

/* ---------- Menu ---------- */

function Menu() {
  const ref = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let anterior = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      const esconder = y > anterior && y > 400;
      el.toggleAttribute("data-oculto", esconder);
      if (esconder) setAberto(false);
      anterior = y;
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const largo = window.matchMedia("(min-width: 1024px)");
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    };
    const aoAlargar = () => setAberto(false);
    window.addEventListener("keydown", aoTeclar);
    largo.addEventListener("change", aoAlargar);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      largo.removeEventListener("change", aoAlargar);
    };
  }, [aberto]);

  return (
    <header ref={ref} className="menu tema-escuro fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6">
      <nav aria-label="Principal" className="mx-auto max-w-[1320px] text-claro">
        <div className="flex h-14 items-center justify-between gap-3 rounded-[14px] border border-claro/10 bg-petroleo/85 pl-5 pr-2 backdrop-blur-md sm:gap-6">
          <a href="#conteudo" className="shrink-0 text-manga" aria-label="Zuco Tecnologia, início">
            <Logo className="h-[18px] w-auto sm:h-5" />
          </a>
          <div className="flex items-center gap-2 lg:gap-7">
            <ul className="hidden items-center gap-7 lg:flex">
              {linksMenu.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="t-rotulo text-nevoa/75 transition-colors duration-150 ease-zuco hover:text-manga"
                  >
                    <span aria-hidden="true" className="text-manga">
                      {dois(s.n)}{" "}
                    </span>
                    {s.rotulo}
                  </a>
                </li>
              ))}
            </ul>
            <button
              ref={botao}
              type="button"
              aria-expanded={aberto}
              aria-controls="menu-painel"
              onClick={() => setAberto((v) => !v)}
              className="t-rotulo h-10 rounded-[10px] border border-claro/20 px-3.5 text-claro transition-colors duration-150 ease-zuco hover:border-manga lg:hidden"
            >
              {aberto ? "fechar" : "menu"}
            </button>
            <span className="hidden min-[400px]:block">
              <a href="#contato" className="btn btn-manga btn-pequeno" onClick={fechar}>
                {CONTATO}
              </a>
            </span>
          </div>
        </div>

        {aberto && (
          <div
            id="menu-painel"
            className="menu-painel mt-2 rounded-[14px] border border-claro/10 bg-petroleo/95 p-3 backdrop-blur-md lg:hidden"
          >
            <ul>
              {linksMenu.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={fechar}
                    className="flex items-baseline gap-4 border-b border-claro/10 px-3 py-4 font-mono text-base text-claro"
                  >
                    <span aria-hidden="true" className="text-sm text-manga">
                      {dois(s.n)}
                    </span>
                    {s.rotulo}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contato" onClick={fechar} className="btn btn-manga mt-3 w-full justify-between">
              {CONTATO}
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

/* ---------- 1. Topo: padrão que responde ao mouse, título que se decifra e um console ---------- */

const U =
  "M0,0L0,50C0,77.61 22.39,100 50,100C77.61,100 100,77.61 100,50L100,0L74,0L74,50C74,63.25 63.25,74 50,74C36.75,74 26,63.25 26,50L26,0Z";
const O = "M50,0A50,50 0 0 0 50,100A50,50 0 0 0 50,0ZM50,26A24,24 0 0 1 50,74A24,24 0 0 1 50,26Z";
const COLUNAS = 16;
const LINHAS = 3;
const PASSO = 114; /* peça de 100 + espaço de 14, como no logo */

type Celula = { x: number; y: number; forma: "u" | "o"; giro: number; fraca: boolean };

const celulas: Celula[] = [];
/* Uma coluna a mais de cada lado: a faixa desliza com a rolagem sem abrir buraco na borda. */
for (let y = 0; y < LINHAS; y++) {
  for (let x = -1; x <= COLUNAS; x++) {
    const v = (((x * 7 + y * 3 + x * y * 5 + 2) % 8) + 8) % 8;
    if (v === 7) continue;
    celulas.push({ x, y, forma: v === 4 ? "o" : "u", giro: (v % 4) * 90, fraca: v >= 5 });
  }
}

function girar(e: PointerEvent<SVGPathElement>) {
  const el = e.currentTarget;
  const giro = Number(el.dataset["giro"] ?? "0") + 90;
  el.dataset["giro"] = String(giro);
  /* Soma ao giro automático: a animação usa "rotate", o mouse usa esta variável no "transform". */
  el.style.setProperty("--giro-extra", `${giro}deg`);
}

const linhasGrade = Array.from({ length: LINHAS }, (_, y) => celulas.filter((c) => c.y === y));

function Grade({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${COLUNAS * PASSO - 14} ${LINHAS * PASSO - 14}`}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMin slice"
      overflow="visible"
    >
      {linhasGrade.map((linha, y) => (
        <g
          key={y}
          className="grade-linha"
          style={{ "--dir": y % 2 === 0 ? -1 : 1 } as CSSProperties}
        >
          {linha.map((c) => (
            <g key={c.x} transform={`translate(${c.x * PASSO} ${c.y * PASSO})`}>
              <g className="peca-entra" style={{ "--d": c.x + c.y * 2 } as CSSProperties}>
                <g transform={`rotate(${c.giro} 50 50)`}>
                  <path
                    d={c.forma === "o" ? O : U}
                    fillRule="evenodd"
                    className={`peca-grade ${c.forma === "u" ? "peca-gira" : ""} ${
                      c.fraca ? "peca-fraca fill-petroleo-2" : "fill-manga"
                    }`}
                    data-cursor=""
                    style={{ "--x": c.x + 1, "--y": c.y } as CSSProperties}
                    onPointerEnter={girar}
                  />
                </g>
              </g>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

const console_ = [
  { tipo: "cmd", texto: "zuco diagnosticar --rotina" },
  { tipo: "erro", texto: "pedido no whatsapp", estado: "perdido" },
  { tipo: "erro", texto: "estoque no caderno", estado: "sem validade" },
  { tipo: "erro", texto: "orçamento", estado: "digitado à mão" },
  { tipo: "cmd", texto: "zuco construir --com-prazo" },
  { tipo: "ok", texto: "sistema de pedidos", estado: "pronto" },
  { tipo: "ok", texto: "controle de validade", estado: "pronto" },
  { tipo: "ok", texto: "gerador de propostas", estado: "pronto" },
] as const;

function Console() {
  return (
    <div className="mira w-full max-w-[520px] rounded-xl border border-claro/12 bg-petroleo-2/70 font-mono text-[13px] leading-relaxed backdrop-blur-sm sm:text-sm">
      <div className="flex items-center justify-between border-b border-claro/10 px-4 py-2.5 text-xs text-nevoa/60">
        <span>zuco.sys</span>
        <span>exemplo</span>
      </div>
      <ul className="flex flex-col gap-1 px-4 py-4">
        {console_.map((l, n) => (
          <li key={n} className="console-linha flex items-baseline gap-2" style={i(n)}>
            {l.tipo === "cmd" ? (
              <>
                <span aria-hidden="true" className="text-manga">
                  $
                </span>
                <span className="text-claro">{l.texto}</span>
              </>
            ) : (
              <>
                <span
                  aria-hidden="true"
                  className={l.tipo === "ok" ? "text-manga" : "text-nevoa/60"}
                >
                  {l.tipo === "ok" ? "✓" : "×"}
                </span>
                <span className={l.tipo === "ok" ? "text-claro" : "text-nevoa/60"}>{l.texto}</span>
                <span
                  aria-hidden="true"
                  className="min-w-4 grow border-b border-dotted border-claro/20"
                />
                <span className={l.tipo === "ok" ? "font-bold text-manga" : "text-nevoa/60"}>
                  {l.estado}
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Abertura() {
  const ref = useRef<HTMLElement>(null);
  useProgresso(ref, "sai");
  return (
    <section
      ref={ref}
      data-observa=""
      aria-labelledby="titulo"
      className="tema-escuro malha relative overflow-hidden bg-petroleo text-claro"
    >
      <div className="flex min-h-[100svh] flex-col pt-24 sm:pt-28">
        <div className="h-[18svh] min-h-[110px] w-full overflow-hidden">
          <Grade className="h-full w-full" />
        </div>

        <div className={`${container} flex grow flex-col justify-end pb-10 pt-8 lg:pb-12`}>
          <p className="entra mb-5 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-nevoa/65 sm:text-sm">
            <span>zuco tecnologia</span>
            <span>ilhéus, ba</span>
            <span>14,79° S · 39,03° W</span>
            <span>
              <Relogio /> local
            </span>
          </p>

          <h1
            id="titulo"
            className="t-display"
          >
            <span className="linha">
              <span style={i(0)} className="whitespace-nowrap">
                <Decifra texto="Do problema" atraso={1500} />
              </span>
            </span>
            <span className="linha">
              <span style={i(1)} className="whitespace-nowrap">
                <Decifra texto="ao" atraso={1750} />{" "}
                <Decifra texto="pronto." atraso={1850} className="text-manga" />
              </span>
            </span>
          </h1>

          <div className="mt-8 grid gap-10 border-t border-claro/15 pt-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col items-start gap-7 lg:col-span-6">
              <p
                className="entra t-apoio text-nevoa/85"
                style={i(1)}
              >
                A gente monta o sistema em volta da rotina que a sua empresa já tem. Sistema,
                aplicativo, automação e inteligência artificial que pega no serviço.
              </p>
              <div className="entra flex flex-wrap items-center gap-x-8 gap-y-5" style={i(2)}>
                <a href="#contato" className="btn btn-manga">
                  {CONTATO}
                  <ArrowRight size={18} weight="bold" aria-hidden="true" />
                </a>
                <a
                  href="#projetos"
                  className="t-rotulo inline-flex items-center gap-2 text-claro underline decoration-claro/30 underline-offset-[6px] transition-colors duration-150 ease-zuco hover:decoration-manga"
                >
                  ver projetos
                  <ArrowDown size={14} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="entra flex lg:col-span-6 lg:justify-end" style={i(3)}>
              <Console />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Faixa de frases, puxada pela rolagem ---------- */

const frases = [
  "Menos planilha. Mais negócio.",
  "Tecnologia que pega no serviço.",
  "Seu jeito, em sistema.",
  "Abre, gira, resolve.",
];

function Faixa() {
  const ref = useRef<HTMLDivElement>(null);
  useProgresso(ref, "passa");
  const linha =
    "t-frase flex w-max items-center gap-10 whitespace-nowrap";
  const Peca = () => (
    <svg
      viewBox="0 0 100 100"
      className="h-[0.62em] w-auto shrink-0 fill-current"
      aria-hidden="true"
    >
      <path d={U} />
    </svg>
  );
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden bg-manga py-12 text-petroleo md:py-16"
    >
      <div className={`faixa-a ${linha}`}>
        {[...frases, ...frases].map((f, n) => (
          <span key={n} className="flex items-center gap-10">
            {f}
            <Peca />
          </span>
        ))}
      </div>
      <div className={`faixa-b mt-4 text-petroleo/25 ${linha}`}>
        {[...frases.slice(2), ...frases, ...frases.slice(0, 2)].map((f, n) => (
          <span key={n} className="flex items-center gap-10">
            {f}
            <Peca />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- 3. Manifesto: as letras acendem conforme a página rola ---------- */

const manifesto = [
  "Tem empresa boa rodando em planilha.",
  "Tem pedido que se perde no WhatsApp.",
  "Tem dono que sabe exatamente onde dói, mas não tem tempo de procurar quem resolva.",
];
const fechoManifesto = "A Zuco nasceu em Ilhéus para isso.";

const corpoManifesto = manifesto.join(" ");
const semEspaco = (t: string) => t.replace(/ /g, "").length;
/* Pausa, em letras, entre o texto e o fecho em manga. */
const PAUSA_FECHO = 8;
const inicioFecho = semEspaco(corpoManifesto) + PAUSA_FECHO;
const totalLetras = inicioFecho + semEspaco(fechoManifesto);

/* Cada letra leva a sua posição em --i; a palavra não quebra no meio. */
function Letras({ texto, de }: { texto: string; de: number }) {
  let k = de;
  return texto.split(" ").map((palavra, n) => (
    <Fragment key={n}>
      <span className="palavra">
        {[...palavra].map((letra, m) => (
          <span key={m} className="letra" style={i(k++)}>
            {letra}
          </span>
        ))}
      </span>{" "}
    </Fragment>
  ));
}

function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  useProgresso(ref, "fixo");

  return (
    <section
      ref={ref}
      id="manifesto"
      aria-labelledby="manifesto-titulo"
      data-observa=""
      className="tema-escuro malha relative bg-petroleo text-claro motion-safe:h-[240vh]"
    >
      <div className="flex items-center motion-safe:sticky motion-safe:top-0 motion-safe:h-[100dvh] motion-reduce:py-24 motion-reduce:md:py-36">
        <div className={container}>
          <div className="mb-8 md:mb-10">
            <Rotulo id="manifesto" />
            <h2 id="manifesto-titulo" className="sr-only">
              Manifesto
            </h2>
          </div>
          <p
            className="manifesto-texto t-frase max-w-[24ch]"
            style={{ "--n": totalLetras } as CSSProperties}
          >
            <span className="sr-only">
              {corpoManifesto} {fechoManifesto}
            </span>
            <span aria-hidden="true">
              <Letras texto={corpoManifesto} de={0} />
              <span className="mt-[0.35em] block text-manga">
                <Letras texto={fechoManifesto} de={inicioFecho} />
              </span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Projetos: trilho horizontal preso à rolagem, telas que inclinam em 3D ---------- */

type Projeto = {
  nome: string;
  cliente: string;
  setor: string;
  tipo: "sistema" | "site";
  texto: string;
  computador: string;
  celular: string;
  altComputador: string;
  altCelular: string;
  computadorLongo?: boolean;
  celularLongo?: boolean;
  destaque: "computador" | "celular";
};

const projetos: Projeto[] = [
  {
    nome: "Térreo Mini-Market",
    cliente: "Mercado autônomo dentro de condomínio, em Ilhéus",
    setor: "varejo",
    tipo: "site",
    texto:
      "Negócio de um dos sócios. O site fala com moradores, síndicos e empresas, cada um com a sua página. Por trás, também fizemos o app do morador, o app de compras e validade e o CRM de venda para condomínios.",
    computador: midia.terreoSiteComputadorLongo,
    celular: midia.terreoSiteCelularLongo,
    altComputador: "Site do Térreo Mini-Market aberto no computador.",
    altCelular: "Site do Térreo Mini-Market no celular.",
    computadorLongo: true,
    celularLongo: true,
    destaque: "computador",
  },
  {
    nome: "Simulador de financiamento",
    cliente: "Andrade & Mesquita, imobiliária",
    setor: "construção",
    tipo: "sistema",
    texto:
      "O corretor informa valor do imóvel, entrada, parcelas, balões, FGTS e permuta. O simulador monta na hora o resumo, o cronograma, a comparação SAC e Price e os custos de cartório, e gera a proposta em PDF ou WhatsApp.",
    computador: midia.simuladorFinanciamentoComputador,
    celular: midia.simuladorFinanciamentoCelular,
    altComputador: "Simulador de financiamento no computador, com uma simulação de exemplo.",
    altCelular: "Simulador de financiamento no celular.",
    destaque: "computador",
  },
  {
    nome: "Gerador de propostas",
    cliente: "Beleza Brasileira, clínica de estética em Feira de Santana",
    setor: "serviços",
    tipo: "sistema",
    texto:
      "A recepção escolhe os procedimentos e o sistema monta a proposta com preço, parcelamento e validade, pronta para mandar no WhatsApp como imagem ou PDF. Antes, cada orçamento era digitado à mão na conversa.",
    computador: midia.geradorPropostasComputador,
    celular: midia.geradorPropostasCelular,
    altComputador: "Gerador de propostas no computador, com dados de exemplo.",
    altCelular: "Proposta gerada no celular para uma cliente de exemplo.",
    destaque: "celular",
  },
  {
    nome: "Beleza Brasileira",
    cliente: "A mesma clínica, agora com site e sistema",
    setor: "serviços",
    tipo: "site",
    texto:
      "Site da clínica, com o laser explicado por tipo de pele e SEO local para aparecer nas buscas de Feira de Santana.",
    computador: midia.belezaBrasileiraComputadorLongo,
    celular: midia.belezaBrasileiraCelular,
    altComputador: "Site da clínica Beleza Brasileira no computador.",
    altCelular: "Site da clínica Beleza Brasileira no celular.",
    computadorLongo: true,
    destaque: "computador",
  },
  {
    nome: "Lumos Pré-Vestibular",
    cliente: "Pré-vestibular em Feira de Santana",
    setor: "educação",
    tipo: "site",
    texto: "Apresenta as turmas, os aprovados e os professores, e leva o aluno até a matrícula.",
    computador: midia.lumosComputador,
    celular: midia.lumosCelularLongo,
    altComputador: "Site do Lumos Pré-Vestibular no computador.",
    altCelular: "Site do Lumos Pré-Vestibular no celular.",
    celularLongo: true,
    destaque: "celular",
  },
  {
    nome: "Silco Educação",
    cliente: "Formação em computação e IA para escolas",
    setor: "educação",
    tipo: "site",
    texto:
      "Apresenta as jornadas para gestores, professores e alunos, alinhadas às novas regras de IA nas escolas, com blog.",
    computador: midia.silcoComputador,
    celular: midia.silcoCelularLongo,
    altComputador: "Site da Silco Educação no computador.",
    altCelular: "Site da Silco Educação no celular.",
    celularLongo: true,
    destaque: "celular",
  },
];

function inclinar(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
}

function soltar(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

function Tela({ src, alt, longa = false, antecipar }: { src: string; alt: string; longa?: boolean; antecipar: boolean }) {
  return (
    <img
      src={src}
      alt={alt}
      loading={antecipar ? "eager" : "lazy"}
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover object-top ${longa ? "tela-longa" : ""}`}
    />
  );
}

function Telas({ p, arquivo, antecipar }: { p: Projeto; arquivo: string; antecipar: boolean }) {
  const frente = p.destaque === "celular";
  return (
    <div data-reveal="abre">
      <div>
        <div
          className="inclina relative aspect-[16/11.4] w-full"
          data-cursor=""
          onPointerMove={inclinar}
          onPointerLeave={soltar}
        >
          <div
            className={`absolute top-0 overflow-hidden rounded-xl border border-claro/15 bg-petroleo shadow-phone ${
              frente ? "left-0 w-[80%]" : "right-0 w-[90%]"
            }`}
          >
            <div className="flex items-center gap-1.5 border-b border-claro/10 px-3 py-2 font-mono text-xs text-nevoa/70">
              <span aria-hidden="true" className="size-2 bg-manga" />
              <span aria-hidden="true">{arquivo}</span>
            </div>
            <div className="relative aspect-[16/10]">
              <Tela src={p.computador} alt={p.altComputador} longa={p.computadorLongo ?? false} antecipar={antecipar} />
            </div>
          </div>
          <div
            className={`inclina-frente absolute bottom-0 rounded-[20px] border-[5px] border-petroleo bg-petroleo shadow-phone ring-1 ring-claro/15 ${
              frente ? "right-0 w-[30%]" : "left-0 w-[22%]"
            }`}
          >
            <div className="relative aspect-[390/844] overflow-hidden rounded-[15px]">
              <Tela src={p.celular} alt={p.altCelular} longa={p.celularLongo ?? false} antecipar={antecipar} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const resumo = resumoProjetos(projetos);

function Projetos() {
  const secao = useRef<HTMLElement>(null);
  const trilho = useRef<HTMLDivElement>(null);
  const [antecipar, setAntecipar] = useState(false);
  useProgresso(secao, "fixo");

  /* O lazy nativo não prevê a entrada lateral das telas no trilho preso.
     Aquece os prints ao se aproximar da seção, sem competir com a abertura. */
  useEffect(() => {
    const s = secao.current;
    if (!s) return;
    const observer = new IntersectionObserver((entradas) => {
      if (entradas.some((entrada) => entrada.isIntersecting)) {
        setAntecipar(true);
        observer.disconnect();
      }
    }, { rootMargin: "1600px 0px" });
    observer.observe(s);
    return () => observer.disconnect();
  }, []);

  /* No computador a seção prende e o trilho anda de lado. A altura da seção é a distância a percorrer. */
  useEffect(() => {
    const s = secao.current;
    const t = trilho.current;
    if (!s || !t) return;
    const mq = window.matchMedia("(min-width: 960px) and (prefers-reduced-motion: no-preference)");
    const medir = () => {
      if (mq.matches) {
        const dist = Math.max(0, t.scrollWidth - window.innerWidth);
        s.setAttribute("data-pin", "");
        s.style.setProperty("--dist", `${dist}px`);
        s.style.height = `${dist + window.innerHeight}px`;
      } else {
        s.removeAttribute("data-pin");
        s.style.height = "";
      }
    };
    medir();
    window.addEventListener("resize", medir);
    mq.addEventListener("change", medir);
    return () => {
      window.removeEventListener("resize", medir);
      mq.removeEventListener("change", medir);
    };
  }, []);

  return (
    <section
      ref={secao}
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="projetos tema-escuro relative bg-petroleo-2 text-claro"
    >
      <div className="projetos-janela">
        <div
          ref={trilho}
          className="trilho flex flex-col gap-20 px-5 py-24 sm:px-8 min-[960px]:w-max min-[960px]:flex-row min-[960px]:items-center min-[960px]:gap-28 min-[960px]:px-[max(2rem,calc((100vw-1320px)/2+2rem))]"
        >
          <header className="flex shrink-0 flex-col gap-6 min-[960px]:w-[min(520px,40vw)]">
            <Rotulo id="projetos" />
            <h2
              id="projetos-titulo"
              data-reveal
              style={i(1)}
              className="t-secao"
            >
              <Decifra texto="Em uso." />
              <br />
              <Decifra texto="Todo dia." atraso={250} className="text-manga" />
            </h2>
            <p
              data-reveal
              style={i(2)}
              className="t-apoio text-nevoa/80"
            >
              {resumo.entregues}: {resumo.tipos}. Os prints de sistema usam dados de exemplo.
            </p>
            <p
              data-reveal
              style={i(3)}
              aria-hidden="true"
              className="hidden items-center gap-3 font-mono text-sm text-nevoa/60 min-[960px]:flex"
            >
              role para avançar
              <ArrowRight size={14} weight="bold" />
            </p>
            <nav aria-label="Índice dos projetos" className="mt-4 min-[960px]:hidden">
              <ol className="grid border-t border-claro/15 sm:grid-cols-2 sm:gap-x-8">
                {projetos.map((p, n) => (
                  <li key={p.nome}>
                    <a
                      href={`#projeto-${dois(n + 1)}`}
                      className="flex min-h-12 items-center gap-4 border-b border-claro/15 py-3 font-mono text-sm text-claro transition-colors duration-150 ease-zuco hover:text-manga"
                    >
                      <span aria-hidden="true" className="text-manga">
                        {dois(n + 1)}
                      </span>
                      <span className="min-w-0 grow truncate">{p.nome}</span>
                      <ArrowDown size={14} weight="bold" aria-hidden="true" className="shrink-0" />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </header>

          {projetos.map((p, n) => (
            <article
              key={p.nome}
              id={`projeto-${dois(n + 1)}`}
              className="grid shrink-0 gap-8 min-[960px]:w-[min(1060px,84vw)] min-[960px]:grid-cols-[minmax(0,0.72fr)_minmax(0,1.4fr)] min-[960px]:items-center min-[960px]:gap-12"
            >
              <div className="flex flex-col gap-3">
                <p data-reveal className="flex flex-wrap items-center gap-3 font-mono text-sm">
                  <span className="text-manga">
                    {dois(n + 1)}
                    <span className="text-nevoa/45">/{dois(projetos.length)}</span>
                  </span>
                  <span className="rounded-md border border-manga/60 px-2 py-0.5 text-xs text-manga">
                    {p.tipo}
                  </span>
                  <span className="rounded-md border border-claro/20 px-2 py-0.5 text-xs text-nevoa/75">
                    {p.setor}
                  </span>
                </p>
                <h3
                  data-reveal
                  style={i(1)}
                  className="t-item mt-2"
                >
                  {p.nome}
                </h3>
                <p data-reveal style={i(2)} className="text-sm font-medium text-nevoa/70">
                  {p.cliente}
                </p>
                <p
                  data-reveal
                  style={i(3)}
                  className="t-corpo mt-3 max-w-[44ch] border-l-2 border-manga pl-4 text-nevoa/85"
                >
                  {p.texto}
                </p>
              </div>
              <Telas p={p} arquivo={`projeto_${dois(n + 1)}.${p.tipo}`} antecipar={antecipar} />
            </article>
          ))}

          <div className="flex shrink-0 flex-col items-start gap-6 border-t border-claro/15 pt-12 min-[960px]:w-[min(560px,42vw)] min-[960px]:border-0 min-[960px]:pt-0">
            <p className="font-mono text-sm text-manga" aria-hidden="true">
              {dois(projetos.length + 1)}/??
            </p>
            <p className="t-frase">
              O próximo pode ser o seu.
            </p>
            <a href="#contato" className="btn btn-manga">
              {CONTATO}
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-8 hidden px-8 min-[960px]:block"
        >
          <div className="mx-auto h-[3px] max-w-[1320px] bg-claro/10">
            <div className="projetos-barra h-full bg-manga" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Método: a peça do logo em três posições, presa à rolagem ---------- */

const passos = [
  {
    titulo: "Aberto",
    estado: "o problema chega",
    texto:
      "Me mostra como você faz hoje. A gente olha a rotina de perto, sem formulário de requisitos, e entende o que trava.",
  },
  {
    titulo: "Gira",
    estado: "a zuco trabalha",
    texto:
      "Você recebe o que vai ser feito, o prazo e o valor. Depois a gente constrói e entrega por etapa.",
  },
  {
    titulo: "Fecha",
    estado: "está resolvido",
    texto: "O sistema entra na sua operação e funciona na segunda de manhã.",
  },
];

const textoPasso = (n: number) => `passo ${n + 1} de ${passos.length}`;

function marcarPasso(p: number, el: HTMLElement) {
  const atual = Math.min(passos.length - 1, Math.floor(p * passos.length));
  const passo = String(atual);
  if (el.dataset["passo"] === passo) return;
  el.dataset["passo"] = passo;
  el.querySelectorAll(".passo").forEach((item, n) => {
    if (n === atual) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
  const texto = el.querySelector("[data-passo-atual]");
  if (texto) texto.textContent = textoPasso(atual);
}

function Metodo() {
  const ref = useRef<HTMLElement>(null);
  useProgresso(ref, "fixo", marcarPasso);

  return (
    <section
      ref={ref}
      id="metodo"
      aria-labelledby="metodo-titulo"
      data-passo="0"
      className="tema-escuro malha relative h-[320vh] bg-petroleo text-claro"
    >
      <div className="sticky top-0 flex h-[100dvh] items-start overflow-hidden pt-20 md:items-center md:pt-16">
        <div className={`${container} flex flex-col gap-6 md:gap-10 lg:gap-14`}>
          <div className="grid items-end gap-5 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-8">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <Rotulo id="metodo" />
                <p data-passo-atual aria-live="polite" className="t-rotulo text-nevoa/75">
                  {textoPasso(0)}
                </p>
              </div>
              <h2 id="metodo-titulo" className="t-secao">
                <Decifra texto="Uma peça." />
                <br />
                <Decifra texto="Três posições." atraso={250} />
              </h2>
              <p className="t-corpo mt-5 hidden max-w-[46ch] text-nevoa/75 md:block [@media(min-height:780px)]:block">
                O U gira um quarto de volta e vira C. Duas metades fecham o O. É o nosso logo e é o
                nosso jeito de trabalhar.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="flex justify-center md:col-span-4 md:justify-end"
            >
              <svg
                viewBox="-25 -10 200 120"
                className="h-[13vh] w-auto fill-manga md:h-auto md:w-full md:max-w-[340px]"
              >
                <g className="volta-giro">
                  <path d="M50,0A50,50 0 0 0 50,100L50,74A24,24 0 0 1 50,26Z" />
                  <rect className="volta-braco" x="49.5" y="0" width="50.5" height="26" />
                  <rect className="volta-braco" x="49.5" y="74" width="50.5" height="26" />
                </g>
                <path
                  className="volta-metade"
                  d="M50,0A50,50 0 0 1 50,100L50,74A24,24 0 0 0 50,26Z"
                />
              </svg>
            </div>
          </div>

          <ol className="grid md:grid-cols-3 md:gap-8">
            {passos.map((p, n) => (
              <li
                key={p.titulo}
                data-n={n}
                aria-current={n === 0 ? "step" : undefined}
                className="passo relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-claro/15 py-4 md:block md:py-5"
              >
                <span
                  aria-hidden="true"
                  className="passo-marca absolute inset-x-0 -top-px h-[3px] bg-manga"
                />
                <span className="t-rotulo text-manga md:mb-3 md:block">{dois(n + 1)}</span>
                <div>
                  <h3 className="t-item-sm flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    {p.titulo}
                    <span className="font-mono text-xs font-normal text-nevoa/60">
                      estado: {p.estado}
                    </span>
                  </h3>
                  <p className="passo-texto t-corpo max-w-[46ch] text-nevoa/80">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Diagnóstico: cada linha vira manga e mostra o que a gente constrói ---------- */

const diagnostico = [
  { trava: "Pedido some no meio da conversa do WhatsApp.", sistema: "Sistema de pedidos" },
  {
    trava: "Estoque no caderno. Ninguém sabe o que vence.",
    sistema: "Controle de estoque e validade",
  },
  { trava: "Orçamento digitado à mão, um por um.", sistema: "Gerador de propostas" },
  {
    trava: "Conta de financiamento na calculadora, na frente do cliente.",
    sistema: "Simulador de vendas",
  },
  { trava: "Uma tarde inteira copiando dado entre planilhas.", sistema: "Automação" },
  {
    trava: "A mesma pergunta respondida o dia inteiro.",
    sistema: "Atendimento com inteligência artificial",
  },
];

function Diagnostico() {
  return (
    <section
      id="diagnostico"
      aria-labelledby="diagnostico-titulo"
      className={`bg-claro text-petroleo ${respiro}`}
    >
      <div className={container}>
        <Cabecalho id="diagnostico" tom="mar" titulo={<Decifra texto="Onde trava?" />}>
          <p data-reveal style={i(1)} className="t-apoio text-cinza">
            Você sabe onde a operação emperra. Do outro lado de cada linha está o que a gente
            constrói.
          </p>
        </Cabecalho>

        <ul className="mt-14 border-b border-petroleo/15 md:mt-20">
          {diagnostico.map((d, n) => (
            <li
              key={d.sistema}
              data-reveal
              style={i(n % 3)}
              className="situacao border-t border-petroleo/15"
            >
              <div className="situacao-texto grid gap-x-8 gap-y-2 py-7 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,19rem)] md:items-center md:gap-y-3 md:py-9">
                <span className="font-mono text-sm text-cinza">{dois(n + 1)}</span>
                <p className="t-item">
                  {d.trava}
                </p>
                <p className="situacao-solucao mt-2 md:mt-0 flex items-center justify-start gap-2.5 text-left font-mono text-sm font-bold text-petroleo md:justify-end md:pr-4">
                  <ArrowRight size={16} weight="bold" aria-hidden="true" className="shrink-0" />
                  {d.sistema}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 7. Sócios: duas peças que se encaixam e formam o logo ---------- */

const socios = [
  {
    nome: "Marcelo Zugaib",
    foto: midia.marceloZugaibDuotone,
    bio: "Multiempreendedor, tem negócios no varejo, na construção e na tecnologia. Conhece de perto o canteiro, o balcão e o estoque, e é daí que tira o que um sistema precisa resolver.",
    entra: "esq",
    letras: (
      <svg viewBox="0 0 214 100" className="h-auto w-full fill-manga" aria-hidden="true">
        <path d="M0,0L100,0L100,26L40,74L100,74L100,100L0,100L0,74L60,26L0,26Z" />
        <path d="M114,0L114,50C114,77.61 136.39,100 164,100C191.61,100 214,77.61 214,50L214,0L188,0L188,50C188,63.25 177.25,74 164,74C150.75,74 140,63.25 140,50L140,0Z" />
      </svg>
    ),
  },
  {
    nome: "Gabriel Conti",
    foto: midia.gabrielContiDuotone,
    bio: "Multiempreendedor, é especialista em negócios de educação básica, varejo e tecnologia. Sabe como funciona uma escola e uma loja por dentro, da matrícula ao caixa, e transforma essa rotina em sistema.",
    entra: "dir",
    letras: (
      <svg viewBox="228 0 214 100" className="h-auto w-full fill-manga" aria-hidden="true">
        <path d="M328,0L278,0C250.39,0 228,22.39 228,50C228,77.61 250.39,100 278,100L328,100L328,74L278,74C264.75,74 254,63.25 254,50C254,36.75 264.75,26 278,26L328,26Z" />
        <path
          fillRule="evenodd"
          d="M392,0A50,50 0 0 0 392,100A50,50 0 0 0 392,0ZM392,26A24,24 0 0 1 392,74A24,24 0 0 1 392,26Z"
        />
      </svg>
    ),
  },
];

function Socios() {
  return (
    <section
      id="socios"
      aria-labelledby="socios-titulo"
      className={`overflow-hidden bg-nevoa text-petroleo ${respiro}`}
    >
      <div className={container}>
        <Cabecalho
          id="socios"
          tom="mar"
          titulo={
            <>
              Zu de Zugaib.
              <br />
              <span className="text-mar">Co de Conti.</span>
            </>
          }
        >
          <p data-reveal style={i(1)} className="t-apoio text-cinza">
            Marcelo vem do varejo, da construção e da tecnologia. Gabriel vem da educação básica, do
            varejo e da tecnologia. Os dois sabem como é ter estoque para girar, folha para fechar e
            cliente esperando resposta.
          </p>
          <p data-reveal style={i(2)} className="t-item-sm">
            Duas peças que se encaixam, em Ilhéus.
          </p>
        </Cabecalho>

        <div className="mt-14 grid gap-x-[14px] gap-y-12 sm:grid-cols-2 md:mt-20">
          {socios.map((s) => (
            <figure key={s.nome} data-reveal={s.entra} className="flex flex-col">
              <div
                className={`relative aspect-[4/5] overflow-hidden bg-petroleo-2 ${s.entra === "esq" ? "rounded-2xl sm:rounded-r-none" : "rounded-2xl sm:rounded-l-none"}`}
              >
                <img
                  src={s.foto}
                  alt={`Foto de ${s.nome}.`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-petroleo/90 to-transparent"
                />
                <div
                  className={`absolute bottom-[6%] w-[62%] ${s.entra === "esq" ? "right-0" : "left-0 sm:left-[14px]"}`}
                >
                  {s.letras}
                </div>
              </div>
              <figcaption
                className={`mt-5 flex flex-col gap-1 ${s.entra === "dir" ? "sm:pl-[14px]" : ""}`}
              >
                <span className="t-item-sm">{s.nome}</span>
                <span className="font-mono text-xs text-mar md:text-sm">sócio fundador</span>
                <span className="t-corpo mt-2 max-w-[46ch] text-cinza">
                  {s.bio}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Contato: a pergunta grande sobre manga ---------- */

function Contato() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="tema-manga bg-manga text-petroleo"
    >
      <div className={`${container} ${respiro} grid gap-12 lg:grid-cols-12 lg:gap-10`}>
        <div className="flex flex-col gap-6 lg:col-span-6">
          <Rotulo id="contato" tom="petroleo" />
          <h2
            id="contato-titulo"
            data-reveal
            className="t-secao-xl"
          >
            Conta o que trava.
          </h2>
          <p
            data-reveal
            style={i(1)}
            className="t-apoio font-medium"
          >
            A gente responde no WhatsApp dizendo se dá para resolver e em quanto tempo. Quando não
            recomendamos, dizemos por quê.
          </p>
        </div>
        <div
          data-reveal
          style={i(2)}
          className="rounded-2xl bg-claro p-6 shadow-print sm:p-9 lg:col-span-6 lg:self-end"
        >
          <FormContato />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="h-24 bg-[url('/marca/padrao-petroleo-sobre-manga.svg')] bg-[length:auto_100%] bg-repeat-x md:h-36"
      />
    </section>
  );
}

/* ---------- Rodapé ---------- */

const linkRodape =
  "inline-flex min-h-10 items-center text-claro underline decoration-claro/25 underline-offset-[6px] transition-colors duration-150 ease-zuco hover:decoration-manga";

function Rodape() {
  return (
    <footer className="tema-escuro malha bg-petroleo text-claro">
      <div className={`${container} pb-10 pt-24 md:pt-36`}>
        <p className="t-frase max-w-[22ch]">
          Não vendemos futuro. Entregamos o que funciona{" "}
          <span className="text-manga">na segunda de manhã.</span>
        </p>
        <div className="mt-16 grid gap-x-8 gap-y-10 border-t border-claro/15 pt-10 sm:grid-cols-3 md:mt-24">
          <nav aria-labelledby="rodape-navegar">
            <h2 id="rodape-navegar" className="t-rotulo text-manga">
              navegar
            </h2>
            <ul className="mt-4 flex flex-col font-mono text-sm">
              {secoes.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className={`${linkRodape} gap-3`}>
                    <span aria-hidden="true" className="text-nevoa/60">
                      {dois(s.n)}
                    </span>
                    {s.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="t-rotulo text-manga">contato</h2>
            <ul className="mt-4 flex flex-col font-mono text-sm">
              <li>
                <a href="mailto:contato@zucotecnologia.com.br" className={`${linkRodape} gap-1.5`}>
                  <span className="min-w-0 break-all">contato@zucotecnologia.com.br</span>
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" className="shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href={linkWhatsApp("Olá, Zuco! Quero contar um problema.")}
                  target="_blank"
                  rel="noopener"
                  className={`${linkRodape} gap-1.5`}
                >
                  whatsapp
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" className="shrink-0" />
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="t-rotulo text-manga">zuco</h2>
            <ul className="mt-4 flex flex-col gap-3 pt-2.5 font-mono text-sm text-nevoa/75">
              <li>do problema ao pronto.</li>
              <li>ilhéus, ba</li>
              <li>© 2026 Zuco Tecnologia</li>
            </ul>
          </div>
        </div>
        <Logo className="logo-ao-ver mt-16 w-full text-manga md:mt-24" />
      </div>
    </footer>
  );
}
