import { z } from "zod";

export const ALLOWED_UPLOAD_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export const productEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit phone or WhatsApp number")
    .max(20)
    .regex(/^[+\d\s()-]{10,20}$/, "Please enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(3, "Please enter a short message").max(2000),
  productId: z.string().uuid().nullable().optional(),
  packageId: z.string().uuid().nullable().optional(),
  source: z
    .enum([
      "website_form",
      "callback_request",
      "whatsapp_cta",
      "package_enquiry",
      "contact_page",
    ])
    .default("website_form"),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});

export const customFurnitureSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid phone number")
    .max(20)
    .regex(/^[+\d\s()-]{10,20}$/, "Please enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  furnitureType: z
    .string()
    .trim()
    .min(2, "Please select or specify furniture type")
    .max(100),
  roomType: z.string().trim().min(2, "Please select a room type").max(80),
  dimensions: z
    .string()
    .trim()
    .min(2, "Please provide approximate dimensions")
    .max(160),
  material: z
    .string()
    .trim()
    .min(2, "Please select preferred material")
    .max(100),
  finish: z
    .string()
    .trim()
    .min(2, "Please select preferred finish")
    .max(100),
  budget: z.string().trim().min(2, "Please select a budget range").max(80),
  requirements: z
    .string()
    .trim()
    .min(5, "Please describe your requirements briefly")
    .max(2500),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});
