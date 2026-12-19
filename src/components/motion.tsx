import { useEffect, useRef, useState, type RefObject } from "react";

/* Movimento da página sem biblioteca de animação: o JavaScript só mede a rolagem
   e escreve a variável --p (0 a 1) no elemento. O CSS faz o resto. */

/* fixo: trecho preso (0 quando o topo chega ao topo da tela, 1 no fim do trecho).
   passa: o bloco cruzando a tela. sai: o bloco saindo pelo topo (0 no lugar, 1 fora). */
type Modo = "fixo" | "passa" | "sai";

export function useProgresso(
  ref: RefObject<HTMLElement | null>,
  modo: Modo,
  aoMudar?: (p: number, el: HTMLElement) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const bruto =
        modo === "fixo"
          ? -r.top / Math.max(1, r.height - vh)
          : modo === "sai"
            ? -r.top / Math.max(1, r.height)
            : (vh - r.top) / (vh + r.height);
      const p = Math.min(1, Math.max(0, bruto));
      el.style.setProperty("--p", p.toFixed(4));
      aoMudar?.(p, el);
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, [ref, modo, aoMudar]);
}

const MENOS_MOVIMENTO = "(prefers-reduced-motion: reduce)";

/* Liga a rolagem suave e o revelar ao rolar. Com menos movimento, não faz nada: a página já está pronta. */
export function useMovimento(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const raiz = ref.current;
    if (!raiz || window.matchMedia(MENOS_MOVIMENTO).matches) return;

    raiz.classList.add("motion");
    const olho = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("visto");
          olho.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    raiz.querySelectorAll("[data-reveal], .logo-ao-ver").forEach((el) => olho.observe(el));

    /* Marca o que está na tela: liga will-change e deixa rodar o que fica em giro contínuo. */
    const naTela = new IntersectionObserver((entradas) => {
      for (const e of entradas) e.target.classList.toggle("na-tela", e.isIntersecting);
    });
    const observados = raiz.querySelectorAll("[data-observa]");
    observados.forEach((el) => naTela.observe(el));

    let parar = () => {};
    let vivo = true;
    void import("lenis").then(({ default: Lenis }) => {
      if (!vivo) return;
      const lenis = new Lenis({ autoRaf: true, anchors: true });
      parar = () => lenis.destroy();
    });

    return () => {
      vivo = false;
      olho.disconnect();
      naTela.disconnect();
      observados.forEach((el) => el.classList.remove("na-tela"));
      parar();
      raiz.classList.remove("motion");
    };
  }, [ref]);
}

/* Quadrado que acompanha o mouse e dá um quarto de volta sobre links e botões. Só com mouse. */
export function Cursor() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia(MENOS_MOVIMENTO).matches) return;
    const el = document.getElementById("cursor");
    if (!el) return;
    const brilho = document.getElementById("brilho");
    let x = 0;
    let y = 0;
    let ax = 0;
    let ay = 0;
    let quadro = 0;
    const passo = () => {
      x += (ax - x) * 0.22;
      y += (ay - y) * 0.22;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      quadro = Math.abs(ax - x) + Math.abs(ay - y) > 0.3 ? requestAnimationFrame(passo) : 0;
    };
    const mover = (e: PointerEvent) => {
      if (!el.hasAttribute("data-on")) {
        x = e.clientX;
        y = e.clientY;
        el.setAttribute("data-on", "");
      }
      ax = e.clientX;
      ay = e.clientY;
      el.toggleAttribute(
        "data-ativo",
        e.target instanceof Element && !!e.target.closest("a, button, [data-cursor]"),
      );
      if (brilho) {
        brilho.style.setProperty("--mx", `${e.clientX}px`);
        brilho.style.setProperty("--my", `${e.clientY}px`);
        brilho.toggleAttribute(
          "data-on",
          e.target instanceof Element && !!e.target.closest(".tema-escuro"),
        );
      }
      if (!quadro) quadro = requestAnimationFrame(passo);
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => {
      window.removeEventListener("pointermove", mover);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <>
      <div id="brilho" className="brilho" aria-hidden="true" />
      <div id="cursor" className="cursor" aria-hidden="true">
        <span />
      </div>
    </>
  );
}

/* Texto que se decifra ao entrar na tela: os caracteres rodam e travam, da esquerda para a direita. */
const RUIDO = "01<>/[]_#";

export function Decifra({
  texto,
  className,
  atraso = 0,
}: {
  texto: string;
  className?: string;
  atraso?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia(MENOS_MOVIMENTO).matches) return;
    let quadro = 0;
    let espera = 0;
    let inicio = 0;
    const duracao = 500 + texto.length * 28;
    const rodar = (agora: number) => {
      if (!inicio) inicio = agora;
      const p = Math.min(1, (agora - inicio) / duracao);
      const fixos = Math.floor(p * texto.length);
      let saida = "";
      for (let k = 0; k < texto.length; k++) {
        const c = texto[k] ?? "";
        saida +=
          k < fixos || c === " " ? c : (RUIDO[Math.floor(Math.random() * RUIDO.length)] ?? c);
      }
      el.textContent = p < 1 ? saida : texto;
      quadro = p < 1 ? requestAnimationFrame(rodar) : 0;
    };
    const olho = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        olho.disconnect();
        espera = window.setTimeout(() => {
          quadro = requestAnimationFrame(rodar);
        }, atraso);
      },
      { threshold: 0.4 },
    );
    olho.observe(el);
    return () => {
      olho.disconnect();
      window.clearTimeout(espera);
      if (quadro) cancelAnimationFrame(quadro);
      el.textContent = texto;
    };
  }, [texto, atraso]);

  return (
    <span className={className}>
      <span className="sr-only">{texto}</span>
      <span ref={ref} aria-hidden="true">
        {texto}
      </span>
    </span>
  );
}

/* Hora de Ilhéus, ao vivo. No servidor mostra traços; o navegador preenche. */
export function Relogio() {
  const [hora, setHora] = useState("--:--:--");
  useEffect(() => {
    const formato = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Bahia",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const marcar = () => setHora(formato.format(new Date()));
    marcar();
    const id = window.setInterval(marcar, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{hora}</span>;
}
