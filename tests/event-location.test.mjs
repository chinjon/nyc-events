import assert from "node:assert/strict";
import test from "node:test";
import { getEventLocation } from "../src/components/event-card/event-card-utils.ts";

test("prefers a street segment to the leading landmark and keeps the permit text (#9)", () => {
  const raw = "Bowling Green: Charging Bull Triangle , BROADWAY between BEAVER STREET and STONE STREET, WHITEHALL STREET between STONE STREET and WATER STREET, WATER STREET between WHITEHALL STREET and COENTIES SLIP, Vietnam Veterans Plaza: Vietnam Veterans Plaza";
  assert.deepEqual(getEventLocation(raw, "Manhattan"), {
    label: "BROADWAY between BEAVER STREET and STONE STREET",
    mapQuery: "BROADWAY & BEAVER STREET, Manhattan",
    fullLocation: raw,
  });
});

test("handles repeated addresses, mixed case and extra spacing", () => {
  const raw = "8401 RIDGE BOULEVARD,8401 RIDGE BOULEVARD, RIDGE  BOULEVARD BETWEEN 84 STREET AND 80 STREET, 80 ST between RIDGE BLVD and SHORE ROAD";
  assert.deepEqual(getEventLocation(raw, "Brooklyn"), {
    label: "RIDGE BOULEVARD between 84 STREET and 80 STREET",
    mapQuery: "RIDGE BOULEVARD & 84 STREET, Brooklyn",
    fullLocation: raw,
  });
});

test("a single street segment needs no disclosure or borough", () => {
  assert.deepEqual(getEventLocation("  Main St between A St and B St "), {
    label: "Main St between A St and B St",
    mapQuery: "Main St & A St",
    fullLocation: undefined,
  });
});

test("does not truncate an ordinary address or guess missing cross streets", () => {
  for (const label of ["Pier 17, South Street Seaport", "Main St between A St"]) {
    assert.deepEqual(getEventLocation(label, "Manhattan"), {
      label,
      mapQuery: label + ", Manhattan",
      fullLocation: undefined,
    });
  }
});

test("no map link for a missing or empty location", () => {
  for (const value of [undefined, null, "", "   ", " , , "]) {
    assert.equal(getEventLocation(value, "Queens"), undefined);
  }
});
