import { describe, expect, it } from "vitest";
import { isTouristPlace } from "./wikipedia";

describe("isTouristPlace", () => {
  it("aceita monumentos e sítios turísticos", () => {
    expect(isTouristPlace({ title: "Torre de Belém" })).toBe(true);
    expect(isTouristPlace({ title: "Sé de Lisboa" })).toBe(true);
    expect(
      isTouristPlace({ title: "Louvre", description: "museu em Paris" }),
    ).toBe(true);
  });

  it("rejeita sítios que não são turísticos", () => {
    expect(isTouristPlace({ title: "Estádio José Alvalade" })).toBe(false);
    expect(isTouristPlace({ title: "Avenidas Novas" })).toBe(false);
  });
});
