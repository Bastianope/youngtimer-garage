import { describe, expect, it } from "vitest";
import { parseSp95Stations } from "@/lib/fuel/sp95-stations";

const now = new Date("2026-12-11T12:00:00Z");

describe("parseSp95Stations", () => {
  it("garde les stations récentes avec coordonnées et prix", () => {
    const stations = parseSp95Stations(
      [
        {
          id: 1,
          adresse: "1 route de Brest",
          ville: "Carhaix-Plouguer",
          cp: "29270",
          geom: { lat: 48.276, lon: -3.573 },
          sp95_prix: 1.859,
          sp95_maj: "2026-12-10T08:00:00+00:00",
          sp98_prix: 1.949,
        },
      ],
      now,
    );
    expect(stations).toEqual([[48.276, -3.573, 1.859, 1.949, "Carhaix-Plouguer", "29270", "1 route de Brest", "2026-12-10"]]);
  });

  it("écarte les prix trop anciens, absurdes ou sans position", () => {
    const base = { adresse: "x", ville: "y", cp: "1", sp95_maj: "2026-12-10T08:00:00Z", geom: { lat: 45, lon: 5 } };
    const stations = parseSp95Stations(
      [
        { ...base, sp95_prix: 1.8, sp95_maj: "2026-09-01T08:00:00Z" },
        { ...base, sp95_prix: 0 },
        { ...base, sp95_prix: 1.8, geom: null },
        { ...base, sp95_prix: "1,79", sp98_prix: null },
      ],
      now,
    );
    expect(stations).toHaveLength(1);
    expect(stations[0][2]).toBe(1.79);
    expect(stations[0][3]).toBe(0);
  });

  it("convertit l'ancien format de coordonnées", () => {
    const [station] = parseSp95Stations(
      [{ latitude: "4827600", longitude: "-357300", sp95_prix: 1.8, sp95_maj: "2026-12-10T08:00:00Z" }],
      now,
    );
    expect(station[0]).toBeCloseTo(48.276);
    expect(station[1]).toBeCloseTo(-3.573);
  });
});
