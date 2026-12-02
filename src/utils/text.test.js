import { describe, expect, it } from "vitest";
import { cleanSummary, normalize } from "./text";

describe("normalize", () => {
  it("ignora acentos e maiúsculas na pesquisa", () => {
    expect(normalize("Japão")).toBe("japao");
    expect(normalize("ÁUSTRIA")).toBe("austria");
  });
});

describe("cleanSummary", () => {
  it("tira o texto entre parênteses, incluindo parênteses dentro de parênteses", () => {
    expect(
      cleanSummary(
        "Itália (em italiano: Italia (pronúncia)), oficialmente República Italiana.",
      ),
    ).toBe("Itália, oficialmente República Italiana.");
  });

  it("não mexe num texto sem parênteses", () => {
    expect(cleanSummary("Portugal é um país.")).toBe("Portugal é um país.");
  });
});
