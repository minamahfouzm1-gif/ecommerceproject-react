import * as zod from "zod";

export const contactSchema = zod.object({
  fullName: zod.string().trim().min(3, "Name must be at least 3 characters"),

  email: zod.string().trim().email("Please enter a valid email address"),

  subject: zod.string().min(1, "Please select a subject"),

  message: zod
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters"),
});

export type ContactSchemaType = zod.infer<typeof contactSchema>;
