import { describe, expect, it } from "vitest";
import { hashPin, randomInviteCode, sign, unsign, verifyPin } from "@/lib/crypto";

describe("parent PIN", () => {
  it("accepts the right PIN and rejects a wrong one", () => {
    const stored = hashPin("2580");
    expect(verifyPin("2580", stored)).toBe(true);
    expect(verifyPin("2581", stored)).toBe(false);
  });
  it("never stores the PIN itself", () => {
    expect(hashPin("2580")).not.toContain("2580");
  });
  it("uses a different salt every time", () => {
    expect(hashPin("2580")).not.toBe(hashPin("2580"));
  });
  it("rejects missing or malformed hashes", () => {
    expect(verifyPin("2580", null)).toBe(false);
    expect(verifyPin("2580", "garbage")).toBe(false);
  });
});

describe("signed cookies", () => {
  const secret = "x".repeat(32);
  it("round-trips", () => {
    expect(unsign(secret, sign(secret, ["user1", "child1"]), 2)).toEqual(["user1", "child1"]);
  });
  it("rejects tampering (e.g. a child switching to another family's profile)", () => {
    const value = sign(secret, ["user1", "child1"]);
    expect(unsign(secret, value.replace("child1", "child2"), 2)).toBeNull();
  });
  it("rejects a different secret", () => {
    expect(unsign("y".repeat(32), sign(secret, ["a", "b"]), 2)).toBeNull();
  });
  it("rejects the wrong shape", () => {
    expect(unsign(secret, undefined, 2)).toBeNull();
    expect(unsign(secret, sign(secret, ["a"]), 2)).toBeNull();
  });
});

describe("invite codes", () => {
  it("are 8 easy-to-read characters", () => {
    for (let i = 0; i < 50; i++) expect(randomInviteCode()).toMatch(/^[A-HJ-NP-Z2-9]{8}$/);
  });
});
