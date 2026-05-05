import { describe, expect, it } from "vitest";
import { greeting } from "../src/hello";

describe("greeting", () => {
  it("returns ok", () => {
    expect(greeting()).toBe("ok");
  });
});
