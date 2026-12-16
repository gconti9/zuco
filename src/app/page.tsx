import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Logo, PecaAberta, PecaFecha, PecaGira } from "@/components/Logo";
import { FormContato } from "@/components/FormContato";

const CONTATO = "Conte seu problema";

export default function Inicio() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-petroleo focus:px-4 focus:py-3 focus:text-claro">
        Pular para o conteúdo
      </a>
      <Topo />
      <main id="conteudo">
        <Abertura />
        <Projetos />
        <Problema />
        <ComoTrabalhamos />
        <Situacoes />
        <QuemSomos />
        <Fechamento />
      </main>
      <Rodape />
    </>
  );
}

const container = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";

/* ---------- Menu ---------- */

function Topo() {
  const links = [
    { href: "#projetos", rotulo: "Projetos" },
    { href: "#como-trabalhamos", rotulo: "Como trabalhamos" },
    { href: "#quem-somos", rotulo: "Sobre" },
  ];
  return (
    <header className="topo-fixo sticky top-0 z-40 border-b border-linha/70 bg-claro/90 backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-claro">
      <div className={`${container} flex h-16 items-center justify-between gap-6 md:h-[72px]`}>
        <a href="#" className="text-petroleo" aria-label="Zuco Tecnologia, início">
          <Logo animar className="h-[22px] w-auto md:h-6" />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-8">
          <ul className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[15px] font-medium text-cinza transition-colors duration-150 ease-zuco hover:text-petroleo">
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contato" className="btn-acao !h-10 !px-4 text-[15px]">
            {CONTATO}
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ---------- 1. Topo da página ---------- */

function Abertura() {
  return (
    <section aria-labelledby="titulo" className="pt-12 md:pt-16 lg:pt-20">
      <div className={container}>
        <h1 id="titulo" className="entra max-w-[15ch] text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-5xl md:max-w-[19ch] lg:text-[4.25rem]">
          Sua empresa rodando sem depender de você para tudo.
        </h1>

        <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start gap-7 lg:col-span-4 lg:pt-2">
            <p className="entra max-w-[34ch] text-lg leading-relaxed text-cinza md:text-xl" style={{ "--i": 1 } as React.CSSProperties}>
              Sistemas, aplicativos e automação feitos em volta da rotina que a sua empresa já tem.
            </p>
            <a href="#contato" className="btn-acao entra" style={{ "--i": 2 } as React.CSSProperties}>
              {CONTATO}
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>

          <figure className="relative lg:col-span-8">
            <div className="abre-entrada relative ml-auto aspect-[16/10] w-[92%] overflow-hidden rounded-2xl border border-linha bg-nevoa shadow-print md:w-[88%]">
              <Image
                src="/prints/terreo-site-computador-longo.webp"
                alt="Site do Térreo Mini-Market aberto no computador: página inicial com o título O mercado do seu prédio."
                fill
                priority
                sizes="(min-width: 1024px) 720px, 92vw"
                className="tela-topo object-cover object-top"
              />
            </div>
            <div className="entra absolute bottom-[-8%] left-0 w-[27%] max-w-[190px] rounded-[22px] border-[5px] border-petroleo bg-petroleo shadow-phone md:w-[24%]" style={{ "--i": 5 } as React.CSSProperties}>
              <div className="relative aspect-[390/844] overflow-hidden rounded-[17px]">
                <Image src="/prints/terreo-site-celular-longo.webp" alt="O mesmo site no celular." fill sizes="190px" className="tela-topo object-cover object-top" />
              </div>
            </div>
            <figcaption className="entra mt-[calc(8%+1.25rem)] ml-[30%] max-w-[46ch] text-sm leading-relaxed text-cinza md:ml-[28%]" style={{ "--i": 6 } as React.CSSProperties}>
              <span className="font-bold text-petroleo">Térreo Mini-Market, Ilhéus.</span> Um negócio de um dos sócios. Fizemos o site, o app do morador, o app que controla compras e validade e o CRM de vendas.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Projetos ---------- */

type Projeto = {
  nome: string;
  cliente: string;
  texto: string;
  img: string;
  alt: string;
  tipo: "computador" | "celular";
  longo?: boolean;
};

const sistemas: Projeto[] = [
  {
    nome: "Simulador de financiamento",
    cliente: "Andrade & Mesquita, imobiliária",
    texto:
      "O corretor informa valor, entrada, parcelas, FGTS e permuta. Na hora sai o cronograma, a comparação SAC e Price, os custos de cartório e a proposta em PDF ou no WhatsApp.",
    img: "/prints/simulador-financiamento-computador.webp",
    alt: "Simulador de financiamento com uma simulação de exemplo: imóvel de 485 mil reais, entrada em três vezes e 36 parcelas.",
    tipo: "computador",
  },
  {
    nome: "Gerador de propostas",
    cliente: "Beleza Brasileira, clínica de estética",
    texto:
      "A recepção escolhe os procedimentos e o sistema monta a proposta com preço, parcelamento e validade, pronta para o WhatsApp. Antes, cada orçamento era digitado à mão.",
    img: "/prints/gerador-propostas-celular.webp",
    alt: "Proposta gerada no celular para uma cliente de exemplo, com depilação a laser, limpeza de pele e drenagem.",
    tipo: "celular",
  },
];

const sites: Projeto[] = [
  {
    nome: "Site da clínica",
    cliente: "Beleza Brasileira, Feira de Santana",
    texto: "Laser explicado por tipo de pele e busca local para aparecer em Feira de Santana.",
    img: "/prints/beleza-brasileira-computador-longo.webp",
    longo: true,
    alt: "Site da clínica Beleza Brasileira, com o título Beleza que acolhe.",
    tipo: "computador",
  },
  {
    nome: "Lumos Pré-Vestibular",
    cliente: "Feira de Santana",
    texto: "Turmas, aprovados e professores, do primeiro clique até a matrícula.",
    img: "/prints/lumos-celular-longo.webp",
    longo: true,
    alt: "Site do Lumos Pré-Vestibular no celular.",
    tipo: "celular",
  },
  {
    nome: "Silco Educação",
    cliente: "Computação e IA para escolas",
    texto: "Jornadas para gestores, professores e alunos, com blog.",
    img: "/prints/silco-celular-longo.webp",
    longo: true,
    alt: "Site da Silco Educação no celular.",
    tipo: "celular",
  },
];

function Midia({ p, alto }: { p: Projeto; alto: string }) {
  if (p.tipo === "computador") {
    return (
      <div className={`abre linha-tela relative overflow-hidden rounded-2xl border border-linha bg-nevoa ${alto}`}>
        <Image src={p.img} alt={p.alt} fill sizes="(min-width: 1024px) 700px, 100vw" className={`object-cover object-top ${p.longo ? "tela-hover" : ""}`} />
      </div>
    );
  }
  return (
    <div className={`abre linha-tela relative overflow-hidden rounded-2xl bg-nevoa ${alto}`}>
      <div className="absolute left-1/2 top-8 w-[min(58%,250px)] -translate-x-1/2 rounded-[22px] border-[5px] border-petroleo bg-petroleo shadow-phone">
        <div className="relative aspect-[390/844] overflow-hidden rounded-[17px]">
          <Image src={p.img} alt={p.alt} fill sizes="250px" className={`object-cover object-top ${p.longo ? "tela-rola" : ""}`} />
        </div>
      </div>
    </div>
  );
}

function Legenda({ p, grande = false }: { p: Projeto; grande?: boolean }) {
  return (
    <div className="mt-5 flex flex-col gap-1.5">
      <h3 className={`font-bold leading-tight ${grande ? "text-2xl" : "text-xl"}`}>{p.nome}</h3>
      <p className="text-sm font-medium text-mar">{p.cliente}</p>
      <p className={`mt-1.5 max-w-[52ch] leading-relaxed text-cinza ${grande ? "text-base" : "text-[15px]"}`}>{p.texto}</p>
    </div>
  );
}

function Projetos() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="pt-36 pb-24 md:pt-44 md:pb-32">
      <div className={container}>
        <h2 id="projetos-titulo" className="revela max-w-[20ch] text-[2.125rem] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl">
          Já está rodando em empresa de verdade.
        </h2>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 lg:grid-cols-12">
          <article className="revela group lg:col-span-7">
            <Midia p={sistemas[0]} alto="aspect-[16/10.5] lg:aspect-auto lg:h-[440px]" />
            <Legenda p={sistemas[0]} grande />
          </article>
          <article className="revela group lg:col-span-5">
            <Midia p={sistemas[1]} alto="aspect-[16/10.5] lg:aspect-auto lg:h-[440px]" />
            <Legenda p={sistemas[1]} grande />
          </article>
        </div>

        <h3 className="revela mt-24 text-lg font-bold text-cinza md:mt-28">Sites</h3>
        <div className="mt-6 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          {sites.map((s, i) => (
            <article key={s.nome} className={`revela group ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}>
              <Midia p={s} alto="aspect-[16/10.5] lg:aspect-auto lg:h-[300px]" />
              <Legenda p={s} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. O problema (única faixa escura) ---------- */

function Problema() {
  return (
    <section aria-labelledby="problema-titulo" className="relative overflow-hidden bg-petroleo text-claro">
      <div className={`${container} py-24 md:py-36`}>
        <h2 id="problema-titulo" className="revela max-w-[19ch] text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.025em] md:text-7xl">
          Sua empresa cresceu. A planilha, não.
        </h2>
        <div className="revela mt-10 grid max-w-[880px] gap-6 md:mt-14 md:grid-cols-2 md:gap-12">
          <p className="text-lg leading-relaxed text-nevoa/85">
            Pedido no WhatsApp, estoque no caderno, obra em quatro planilhas que ninguém mais entende. Funciona até o dia em que não funciona.
          </p>
          <p className="text-lg font-medium leading-relaxed text-claro">
            E quando algo trava, a pergunta cai em você. O dono vira o sistema da empresa.
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="h-28 bg-[url('/marca/padrao-manga-sobre-petroleo.svg')] bg-[length:auto_100%] bg-repeat-x md:h-44" />
    </section>
  );
}

/* ---------- 4. Como trabalhamos ---------- */

const passos = [
  {
    titulo: "Aberto",
    Peca: PecaAberta,
    texto: "Você mostra como faz hoje. A gente olha a rotina de perto e entende o que trava.",
  },
  {
    titulo: "Gira",
    Peca: PecaGira,
    texto: "Dizemos o que vamos fazer, em quanto tempo e por quanto. Depois construímos, com entregas por etapa.",
  },
  {
    titulo: "Fecha",
    Peca: PecaFecha,
    texto: "O sistema entra em uso na sua operação. Está resolvido.",
  },
];

function ComoTrabalhamos() {
  return (
    <section id="como-trabalhamos" aria-labelledby="processo-titulo" className="linha-processo py-24 md:py-36">
      <div className={container}>
        <h2 id="processo-titulo" className="revela text-[2.125rem] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl">
          Aberto, gira, fecha.
        </h2>
        <p className="revela mt-5 max-w-[52ch] text-lg leading-relaxed text-cinza">
          É o desenho do nosso logo e é o jeito que a gente trabalha. A mesma peça, em três posições.
        </p>

        <ol className="relative mt-16 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[38px] hidden h-px bg-linha md:block" />
          {passos.map(({ titulo, Peca, texto }) => (
            <li key={titulo} className="relative flex flex-col gap-5">
              <div className="flex h-[76px] items-center">
                <span className="relative bg-claro pr-5">
                  <Peca className="h-[60px] w-auto text-petroleo md:h-[76px]" />
                </span>
              </div>
              <h3 className="text-2xl font-bold">{titulo}</h3>
              <p className="max-w-[34ch] leading-relaxed text-cinza">{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 5. O que fazemos, por situação ---------- */

const situacoes = [
  { dor: "O pedido chega pelo WhatsApp e se perde no meio da conversa.", solucao: "Sistema de pedidos" },
  { dor: "O estoque está no caderno e ninguém sabe o que vence semana que vem.", solucao: "Controle de estoque e validade" },
  { dor: "Cada orçamento é digitado à mão, um por um.", solucao: "Gerador de propostas" },
  { dor: "O vendedor faz a conta do financiamento na calculadora, na frente do cliente.", solucao: "Simulador de vendas" },
  { dor: "Alguém passa a tarde copiando dado de uma planilha para outra.", solucao: "Automação" },
  { dor: "A equipe responde a mesma pergunta o dia inteiro.", solucao: "Atendimento com IA" },
];

function Situacoes() {
  return (
    <section aria-labelledby="situacoes-titulo" className="bg-nevoa py-24 md:py-32">
      <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-4">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28">
            <h2 id="situacoes-titulo" className="revela text-[2.125rem] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl">
              Isso acontece aí?
            </h2>
            <p className="revela max-w-[32ch] text-lg leading-relaxed text-cinza">
              Se alguma dessas frases parece a sua empresa, é por ela que a gente começa.
            </p>
          </div>
        </div>
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-8">
          {situacoes.map((s) => (
            <li key={s.solucao} className="revela flex flex-col gap-4">
              <p className="font-display text-xl font-bold leading-snug md:text-[1.375rem]">{s.dor}</p>
              <p className="flex items-center gap-2 font-medium text-mar">
                <ArrowRight size={16} weight="bold" aria-hidden="true" className="shrink-0" />
                {s.solucao}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 6. Quem somos ---------- */

const socios = [
  {
    nome: "Marcelo Zugaib",
    foto: "/fotos/marcelo-zugaib-duotone.jpg",
    bio: "Multiempreendedor no varejo, na construção e na tecnologia. Conhece de perto o canteiro, o balcão e o estoque.",
  },
  {
    nome: "Gabriel Conti",
    foto: "/fotos/gabriel-conti-duotone.jpg",
    bio: "Multiempreendedor e especialista em negócios de educação básica, varejo e tecnologia. Da matrícula ao caixa.",
  },
];

function QuemSomos() {
  return (
    <section id="quem-somos" aria-labelledby="socios-titulo" className="py-24 md:py-36">
      <div className={`${container} grid gap-14 lg:grid-cols-12 lg:gap-8`}>
        <div className="flex flex-col gap-6 lg:col-span-5 lg:pr-8">
          <h2 id="socios-titulo" className="revela text-[2.125rem] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl">
            Zu de Zugaib. Co de Conti.
          </h2>
          <p className="revela text-lg leading-relaxed text-cinza">
            A Zuco junta dois empreendedores que já tocam empresa. Sabemos como é ter estoque para girar, folha para fechar e cliente esperando resposta.
          </p>
          <p className="revela font-display text-xl font-bold leading-snug">
            Em comum, o varejo e a tecnologia. Na diferença, a obra e a escola.
          </p>
          <p className="revela text-cinza">De Ilhéus, para empresas do Sul da Bahia.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
          {socios.map((s, i) => (
            <figure key={s.nome} className={`revela flex flex-col ${i === 1 ? "lg:mt-16" : ""}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-nevoa">
                <Image src={s.foto} alt={`Foto de ${s.nome}.`} fill sizes="(min-width: 1024px) 340px, 50vw" className="object-cover" />
              </div>
              <figcaption className="mt-4 flex flex-col gap-1">
                <span className="font-display text-lg font-bold md:text-xl">{s.nome}</span>
                <span className="text-sm font-medium text-mar">Sócio fundador</span>
                <span className="mt-1.5 text-[15px] leading-relaxed text-cinza">{s.bio}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. Fechamento (único bloco centralizado) ---------- */

function Fechamento() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="pb-24 md:pb-36">
      <div className={container}>
        <div className="mx-auto max-w-[760px] rounded-2xl border border-linha bg-nevoa/60 px-5 py-12 text-center sm:px-10 md:py-16">
          <h2 id="contato-titulo" className="revela text-[2.125rem] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-5xl">
            Me mostra como você faz hoje.
          </h2>
          <p className="revela mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed text-cinza">
            Em uma conversa a gente diz se dá para resolver e em quanto tempo. Se não fizer sentido, dizemos por quê.
          </p>
          <div className="mt-10">
            <FormContato />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Rodapé ---------- */

function Rodape() {
  return (
    <footer className="border-t border-linha">
      <div className={`${container} flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between`}>
        <div className="flex flex-col gap-4">
          <Logo className="h-7 w-auto self-start text-petroleo" />
          <p className="font-display text-lg font-bold">Do problema ao pronto.</p>
          <p className="max-w-[40ch] text-sm leading-relaxed text-cinza">Sistemas, aplicativos e automação para empresas do Sul da Bahia. Ilhéus, BA.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm md:items-end">
          <a href="mailto:contato@zucotecnologia.com.br" className="inline-flex items-center gap-1.5 font-medium text-mar hover:underline hover:underline-offset-4">
            contato@zucotecnologia.com.br
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </a>
          <p className="text-cinza">© 2026 Zuco Tecnologia</p>
        </div>
      </div>
    </footer>
  );
}
