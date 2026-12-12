import { z } from "zod";

const trimmed = (max: number) => z.string().trim().max(max);
const required = (max: number) => z.string().trim().min(1, "Required").max(max);

/** Only http(s) URLs — blocks javascript:, data: etc. */
export const safeUrl = z
  .string()
  .trim()
  .max(2048)
  .refine((v) => {
    try {
      const u = new URL(v);
      return u.protocol === "https:" || u.protocol === "http:";
    } catch {
      return false;
    }
  }, "Must be a valid http(s) URL");

/** Empty string, an http(s) URL, or a site-relative path like /images/x.png */
export const optionalUrlOrPath = z
  .string()
  .trim()
  .max(2048)
  .refine(
    (v) => v === "" || /^\/(?!\/)[\w\-./]+$/.test(v) || safeUrl.safeParse(v).success,
    "Must be empty, a /path, or an http(s) URL"
  );

const optionalUrl = z.union([z.literal(""), safeUrl]);

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(128),
});

export const profileSchema = z.object({
  name: required(120),
  role: required(120),
  headline: required(300),
  bio: required(2000),
  bioSecondary: trimmed(1000),
  education: required(200),
  location: trimmed(120),
  email: z.string().trim().email().max(254),
  resumeUrl: optionalUrl,
  avatar: optionalUrlOrPath,
  available: z.boolean(),
  focusAreas: z.array(required(80)).max(12),
  socials: z.object({
    github: optionalUrl,
    linkedin: optionalUrl,
    facebook: optionalUrl,
    twitter: optionalUrl,
    website: optionalUrl,
  }),
});

export const statSchema = z.object({
  value: required(20),
  label: required(120),
  order: z.coerce.number().int().min(0).max(9999),
});

export const experienceSchema = z.object({
  company: required(120),
  role: required(160),
  period: trimmed(80),
  focus: required(200),
  description: trimmed(2000),
  order: z.coerce.number().int().min(0).max(9999),
});

export const projectSchema = z.object({
  title: required(120),
  category: required(120),
  description: required(1500),
  image: optionalUrlOrPath,
  tech: z.array(required(40)).max(20),
  links: z
    .array(
      z.object({
        label: required(40),
        url: safeUrl,
        kind: z.enum(["live", "repo", "other"]),
      })
    )
    .max(10),
  featured: z.boolean(),
  published: z.boolean(),
  year: trimmed(10),
  order: z.coerce.number().int().min(0).max(9999),
});

export const skillSchema = z.object({
  name: required(60),
  icon: optionalUrlOrPath,
  category: required(40),
  order: z.coerce.number().int().min(0).max(9999),
});

export const contactSchema = z.object({
  name: required(100),
  email: z.string().trim().email().max(254),
  body: z.string().trim().min(10, "Please write at least 10 characters").max(3000),
  company: z.string().max(0).optional(), // honeypot
});

export const idSchema = z.string().min(1).max(40).regex(/^[a-z0-9]+$/i);
