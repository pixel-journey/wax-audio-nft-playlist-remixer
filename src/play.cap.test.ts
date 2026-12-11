import { describe, expect, it } from "vitest";
import { isAtCap, program } from "./play";

describe("isAtCap", () => {
  it("is true when total equals the cap", () => {
    const tracks = [
      { id: "a", seconds: 30 },
      { id: "b", seconds: 30 },
    ];
    expect(program(tracks, 60)).toEqual({ ok: true, total: 60 });
    expect(isAtCap(tracks, 60)).toEqual({ ok: true, atCap: true });
    expect(isAtCap(tracks, 61)).toEqual({ ok: true, atCap: false });
  });
});
