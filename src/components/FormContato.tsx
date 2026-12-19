import { useState, type FormEvent, type ReactNode } from "react";
import { WhatsappLogo } from "@phosphor-icons/react";
import { linkWhatsApp } from "@/config";

type Campo = "nome" | "empresa" | "problema";
type Erros = Partial<Record<Campo, string>>;

const campoBase =
  "w-full rounded-[10px] border border-linha bg-claro px-4 text-base text-petroleo placeholder:text-cinza/80 transition-[border-color,box-shadow] duration-150 ease-zuco hover:border-cinza/50 focus:border-mar focus:outline-hidden focus-visible:outline-hidden focus:ring-[3px] focus:ring-mar/25 aria-[invalid=true]:border-alerta";

function montarMensagem(v: Record<Campo, string>) {
  const quem = v.empresa ? `${v.nome}, ${v.empresa}` : v.nome;
  return `Olá, Zuco! Aqui é ${quem}.\n\nO que está travando hoje: ${v.problema}`;
}

export function FormContato() {
  const [erros, setErros] = useState<Erros>({});
  const [enviado, setEnviado] = useState<string | null>(null);

  function aoEnviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const v = {
      nome: String(dados.get("nome") ?? "").trim(),
      empresa: String(dados.get("empresa") ?? "").trim(),
      problema: String(dados.get("problema") ?? "").trim(),
    };

    const novos: Erros = {};
    if (v.nome.length < 2) novos.nome = "Escreva seu nome.";
    if (v.problema.length < 10) novos.problema = "Conte em uma ou duas frases o que está travando.";
    setErros(novos);
    if (Object.keys(novos).length > 0) {
      const primeiro = Object.keys(novos)[0];
      if (primeiro) document.getElementById(primeiro)?.focus();
      return;
    }

    const url = linkWhatsApp(montarMensagem(v));
    // Abre na hora do clique, para o navegador não bloquear a janela.
    window.open(url, "_blank", "noopener");
    setEnviado(url);
  }

  if (enviado) {
    return (
      <div role="status" className="flex flex-col items-center gap-3 py-8 text-center">
        <WhatsappLogo size={40} weight="regular" className="text-feito" aria-hidden="true" />
        <p className="font-display text-2xl font-bold">Sua mensagem está pronta no WhatsApp.</p>
        <p className="max-w-sm text-cinza">
          É só tocar em enviar. A gente responde por lá com o próximo passo.
        </p>
        <a
          href={enviado}
          target="_blank"
          rel="noopener"
          className="mt-2 font-medium text-mar underline decoration-mar/40 underline-offset-4 hover:decoration-mar"
        >
          O WhatsApp não abriu? Toque aqui.
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={aoEnviar} noValidate className="grid gap-5 text-left sm:grid-cols-2">
      <Bloco id="nome" rotulo="Seu nome" erro={erros.nome}>
        <input
          id="nome"
          name="nome"
          autoComplete="name"
          aria-invalid={!!erros.nome}
          aria-describedby={erros.nome ? "nome-erro" : undefined}
          className={`${campoBase} h-12`}
        />
      </Bloco>
      <Bloco id="empresa" rotulo="Empresa" extra="Opcional">
        <input
          id="empresa"
          name="empresa"
          autoComplete="organization"
          className={`${campoBase} h-12`}
        />
      </Bloco>
      <Bloco
        id="problema"
        rotulo="O que está travando hoje?"
        erro={erros.problema}
        ajuda="Não precisa saber o nome técnico. Conte como é hoje."
        className="sm:col-span-2"
      >
        <textarea
          id="problema"
          name="problema"
          rows={4}
          aria-invalid={!!erros.problema}
          aria-describedby={erros.problema ? "problema-erro" : "problema-ajuda"}
          className={`${campoBase} resize-y py-3 leading-relaxed`}
        />
      </Bloco>
      <div className="flex flex-col items-start gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-petroleo">
          <WhatsappLogo size={20} weight="bold" aria-hidden="true" />
          Enviar pelo WhatsApp
        </button>
        <p className="text-sm text-cinza">
          Prefere e-mail?{" "}
          <a
            href="mailto:contato@zucotecnologia.com.br"
            className="font-medium text-mar underline decoration-mar/40 underline-offset-4 hover:decoration-mar"
          >
            contato@zucotecnologia.com.br
          </a>
        </p>
      </div>
    </form>
  );
}

function Bloco({
  id,
  rotulo,
  extra,
  ajuda,
  erro,
  className,
  children,
}: {
  id: string;
  rotulo: string;
  extra?: string;
  ajuda?: string;
  erro?: string | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className ?? ""}`}>
      <label
        htmlFor={id}
        className="flex items-baseline justify-between gap-3 text-sm font-medium text-petroleo"
      >
        {rotulo}
        {extra && <span className="text-cinza">{extra}</span>}
      </label>
      {children}
      {ajuda && !erro && (
        <p id={`${id}-ajuda`} className="text-sm text-cinza">
          {ajuda}
        </p>
      )}
      {erro && (
        <p id={`${id}-erro`} className="text-sm font-medium text-alerta">
          {erro}
        </p>
      )}
    </div>
  );
}
