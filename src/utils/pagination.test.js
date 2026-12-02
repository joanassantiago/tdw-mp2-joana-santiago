import { describe, expect, it } from "vitest";
import { getPages } from "./pagination";

describe("getPages", () => {
  it("mostra todas as páginas quando são 7 ou menos", () => {
    expect(getPages(3, 4)).toEqual([1, 2, 3, 4]);
  });

  it("esconde as páginas do meio com reticências", () => {
    expect(getPages(5, 10)).toEqual([1, "…", 4, 5, 6, "…", 10]);
  });

  it("mostra a página em falta em vez de reticências quando só falta uma", () => {
    expect(getPages(3, 10)).toEqual([1, 2, 3, 4, "…", 10]);
  });

  it("funciona na primeira e na última página", () => {
    expect(getPages(1, 10)).toEqual([1, 2, "…", 10]);
    expect(getPages(10, 10)).toEqual([1, "…", 9, 10]);
  });
});
