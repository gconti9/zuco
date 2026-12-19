/* Texto de resumo dos projetos, sempre calculado a partir da lista. */

const EXTENSO = [
  "zero",
  "um",
  "dois",
  "três",
  "quatro",
  "cinco",
  "seis",
  "sete",
  "oito",
  "nove",
  "dez",
  "onze",
  "doze",
];

export function porExtenso(n: number): string {
  return EXTENSO[n] ?? String(n);
}

/* "a", "a e b", "a, b e c" */
export function listar(itens: string[]): string {
  if (itens.length <= 1) return itens.join("");
  return `${itens.slice(0, -1).join(", ")} e ${itens.at(-1) ?? ""}`;
}

type Resumivel = { tipo: "site" | "sistema"; setor: string };

export function resumoProjetos(projetos: Resumivel[]) {
  const total = projetos.length;
  const sites = projetos.filter((p) => p.tipo === "site").length;
  const sistemas = total - sites;
  const setores = [...new Set(projetos.map((p) => p.setor))];
  const numero = porExtenso(total);
  const entregues = `${numero.charAt(0).toUpperCase()}${numero.slice(1)} ${
    total === 1 ? "projeto entregue" : "projetos entregues"
  } em ${listar(setores)}`;
  const tipos = listar(
    [
      sites > 0 ? `${sites} ${sites === 1 ? "site" : "sites"}` : "",
      sistemas > 0 ? `${sistemas} ${sistemas === 1 ? "sistema" : "sistemas"}` : "",
    ].filter(Boolean),
  );
  return { total, sites, sistemas, setores, entregues, tipos };
}
