import { createInsertSchema } from "drizzle-zod";
import {
  bigserial,
  index,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { z } from "zod/v4";

export const inquiriesTable = pgTable(
  "inquiries",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    company: varchar("company", { length: 160 }),
    email: varchar("email", { length: 254 }).notNull(),
    mobile: varchar("mobile", { length: 40 }),
    country: varchar("country", { length: 100 }),
    service: varchar("service", { length: 120 }),
    budget: varchar("budget", { length: 120 }),
    message: text("message").notNull(),
    source: varchar("source", { length: 32 }).notNull().default("website"),
    status: varchar("status", { length: 32 }).notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("inquiries_email_idx").on(table.email),
    index("inquiries_created_at_idx").on(table.createdAt),
  ],
);

export const insertInquirySchema = createInsertSchema(inquiriesTable).omit({
  id: true,
  source: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});

export const inquiryInputSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  company: z.string().trim().max(160).optional(),
  email: z.string().trim().email("Enter a valid email address").max(254),
  mobile: z.string().trim().max(40).optional(),
  country: z.string().trim().max(100).optional(),
  service: z.string().trim().max(120).optional(),
  budget: z.string().trim().max(120).optional(),
  message: z.string().trim().min(1, "Message is required").max(5000),
});

export type InquiryInput = z.infer<typeof inquiryInputSchema>;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Inquiry = typeof inquiriesTable.$inferSelect;
