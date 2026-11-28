import { z } from "zod";
import { appConfig } from "@/config/app";

export const emailSchema = z.string().trim().toLowerCase().pipe(z.email({ error: "Please enter a valid email address." }));

export const passwordSchema = z
  .string()
  .min(10, { error: "Please use a password of at least 10 characters." })
  .max(200, { error: "That password is too long." });

export const pinSchema = z
  .string()
  .regex(new RegExp(`^\\d{${appConfig.pin.length}}$`), {
    error: `Your PIN must be exactly ${appConfig.pin.length} digits.`,
  })
  .refine((p) => !/^(\d)\1+$/.test(p) && !["1234", "4321", "0123", "9876"].includes(p), {
    error: "That PIN is too easy to guess. Please pick another.",
  });

export const nicknameSchema = z
  .string()
  .trim()
  .min(1, { error: "Please enter a first name or nickname." })
  .max(20, { error: "Please keep it to 20 letters or fewer." })
  .regex(/^[\p{L}][\p{L}' -]*$/u, { error: "Please use letters only (no numbers or symbols)." })
  .refine((n) => n.split(/\s+/).length <= 2, {
    error: "Please use just a first name or nickname, not a full name.",
  });

export const levelSchema = z.enum(["P5", "P6"], { error: "Please choose P5 or P6." });

export const AVATARS = ["coral", "teal", "sun", "violet", "leaf", "sky"] as const;
export const avatarSchema = z.enum(AVATARS);

export const inviteCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9]{4,16}$/, { error: "Please check the invite code." });
