
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const sermons = pgTable("sermons", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleSi: text("title_si").notNull(),
  titleEn: text("title_en"), // Optional
  monk: text("monk").notNull(),
  series: text("series"),
  category: text("category"), // Could be JSON array or comma separated
  date: text("date").notNull(), // YYYY-MM-DD
  audioUrl: text("audio_url"),
  youtubeUrl: text("youtube_url"),
  transcriptSi: text("transcript_si"), // Rich text / MDX
  transcriptEn: text("transcript_en"),
  duration: text("duration"),
  featuredImage: text("featured_image"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  content: text("content").notNull(), // MDX
  sourceUrl: text("source_url"),
  canonicalUrl: text("canonical_url"),
  isImported: boolean("is_imported").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// === SCHEMAS ===

export const insertSermonSchema = createInsertSchema(sermons).omit({ id: true, createdAt: true, updatedAt: true });
export const insertArticleSchema = createInsertSchema(articles).omit({ id: true, createdAt: true, updatedAt: true });

// === TYPES ===

export type Sermon = typeof sermons.$inferSelect;
export type InsertSermon = z.infer<typeof insertSermonSchema>;

export type Article = typeof articles.$inferSelect;
export type InsertArticle = z.infer<typeof insertArticleSchema>;

// Request types
export type CreateSermonRequest = InsertSermon;
export type UpdateSermonRequest = Partial<InsertSermon>;

export type CreateArticleRequest = InsertArticle;
export type UpdateArticleRequest = Partial<InsertArticle>;

// Importer types
export interface ImportRequest {
  url: string;
  confirmedPermission: boolean;
}

export interface SearchQueryParams {
  q?: string;
  speaker?: string;
  category?: string;
  lang?: 'si' | 'en';
}

export interface AdminLoginRequest {
  password: string;
}

export interface AdminLoginResponse {
  success: boolean;
  token?: string; // Simple token for session
}
