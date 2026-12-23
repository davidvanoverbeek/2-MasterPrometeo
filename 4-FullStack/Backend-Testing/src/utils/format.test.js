const { toUpperTitle, titleWithYear } = require("./format");

describe("Funcion util de formato", () => {
  it("Retorna el titulo de una pelicula en mayusculas", () => {
    const result = toUpperTitle("El Padrino");
    expect(result).toBe("EL PADRINO");
  });

  it("Retorna el titulo con el año dentro de unos parentesis", () => {
    const result = titleWithYear("El Padrino", 1972);
    expect(result).toBe("El Padrino (1972)");
  });
});
