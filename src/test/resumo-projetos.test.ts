import { describe, expect, it } from "vitest";

import { resumoProjetos } from "@/resumo-projetos";

const p = (tipo: "site" | "sistema", setor: string) => ({ tipo, setor });

describe("resumo dos projetos", () => {
  it("escreve a quantidade por extenso e conta sites e sistemas", () => {
    const r = resumoProjetos([
      p("site", "varejo"),
      p("sistema", "construção"),
      p("sistema", "serviços"),
      p("site", "serviços"),
      p("site", "educação"),
      p("site", "educação"),
    ]);
    expect(r.entregues).toBe("Seis projetos entregues em varejo, construção, serviços e educação");
    expect(r.tipos).toBe("4 sites e 2 sistemas");
  });

  it("acompanha a lista quando ela muda", () => {
    const r = resumoProjetos([p("sistema", "varejo")]);
    expect(r.entregues).toBe("Um projeto entregue em varejo");
    expect(r.tipos).toBe("1 sistema");
  });
});
