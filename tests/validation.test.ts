import { describe, expect, it } from "vitest";
import { emailSchema, inviteCodeSchema, nicknameSchema, passwordSchema, pinSchema } from "@/lib/validation";

describe("child nickname (privacy: first name or nickname only)", () => {
  it.each(["Mei", "Arjun", "Nur Aisyah", "Jun-Hao", "D'Souza"])("accepts %s", (n) => {
    expect(nicknameSchema.safeParse(n).success).toBe(true);
  });
  it.each(["", "Tan Wei Ming Jonathan", "Ali123", "x".repeat(21), "<script>"])("rejects %j", (n) => {
    expect(nicknameSchema.safeParse(n).success).toBe(false);
  });
});

describe("parent PIN rules", () => {
  it("needs exactly 4 digits", () => {
    expect(pinSchema.safeParse("2580").success).toBe(true);
    expect(pinSchema.safeParse("258").success).toBe(false);
    expect(pinSchema.safeParse("25801").success).toBe(false);
    expect(pinSchema.safeParse("ab12").success).toBe(false);
  });
  it("rejects easy PINs", () => {
    for (const p of ["0000", "1111", "1234", "4321"]) expect(pinSchema.safeParse(p).success).toBe(false);
  });
});

describe("login inputs", () => {
  it("normalises emails", () => {
    expect(emailSchema.parse("  Parent@Example.COM ")).toBe("parent@example.com");
    expect(emailSchema.safeParse("not-an-email").success).toBe(false);
  });
  it("needs a password of at least 10 characters", () => {
    expect(passwordSchema.safeParse("short").success).toBe(false);
    expect(passwordSchema.safeParse("long enough pass").success).toBe(true);
  });
  it("upper-cases invite codes", () => {
    expect(inviteCodeSchema.parse(" abcd2345 ")).toBe("ABCD2345");
  });
});
