
import { 
  sermons, articles, 
  type InsertSermon, type InsertArticle,
  type Sermon, type Article,
  type UpdateSermonRequest, type UpdateArticleRequest
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, ilike, or, and } from "drizzle-orm";

export interface IStorage {
  // Sermons
  getSermons(params?: { q?: string, speaker?: string, category?: string }): Promise<Sermon[]>;
  getSermonBySlug(slug: string): Promise<Sermon | undefined>;
  getSermonById(id: number): Promise<Sermon | undefined>;
  createSermon(sermon: InsertSermon): Promise<Sermon>;
  updateSermon(id: number, updates: UpdateSermonRequest): Promise<Sermon>;
  deleteSermon(id: number): Promise<void>;

  // Articles
  getArticles(params?: { q?: string }): Promise<Article[]>;
  getArticleBySlug(slug: string): Promise<Article | undefined>;
  createArticle(article: InsertArticle): Promise<Article>;
  deleteArticle(id: number): Promise<void>;
  
  // Admin
  verifyAdminPassword(password: string): boolean;
}

export class DatabaseStorage implements IStorage {
  async getSermons(params?: { q?: string, speaker?: string, category?: string }): Promise<Sermon[]> {
    const conditions = [];
    
    if (params?.q) {
      const search = `%${params.q}%`;
      conditions.push(or(
        ilike(sermons.titleSi, search),
        ilike(sermons.titleEn, search),
        ilike(sermons.transcriptSi, search)
      ));
    }
    
    if (params?.speaker) {
      conditions.push(eq(sermons.monk, params.speaker));
    }

    if (params?.category) {
      conditions.push(ilike(sermons.category, `%${params.category}%`));
    }

    return await db.select()
      .from(sermons)
      .where(and(...conditions))
      .orderBy(desc(sermons.date));
  }

  async getSermonBySlug(slug: string): Promise<Sermon | undefined> {
    const [sermon] = await db.select().from(sermons).where(eq(sermons.slug, slug));
    return sermon;
  }

  async getSermonById(id: number): Promise<Sermon | undefined> {
    const [sermon] = await db.select().from(sermons).where(eq(sermons.id, id));
    return sermon;
  }

  async createSermon(insertSermon: InsertSermon): Promise<Sermon> {
    const [sermon] = await db.insert(sermons).values(insertSermon).returning();
    return sermon;
  }

  async updateSermon(id: number, updates: UpdateSermonRequest): Promise<Sermon> {
    const [sermon] = await db.update(sermons)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(sermons.id, id))
      .returning();
    return sermon;
  }

  async deleteSermon(id: number): Promise<void> {
    await db.delete(sermons).where(eq(sermons.id, id));
  }

  async getArticles(params?: { q?: string }): Promise<Article[]> {
    const conditions = [];
    if (params?.q) {
      conditions.push(ilike(articles.title, `%${params.q}%`));
    }
    return await db.select()
      .from(articles)
      .where(and(...conditions))
      .orderBy(desc(articles.createdAt));
  }

  async getArticleBySlug(slug: string): Promise<Article | undefined> {
    const [article] = await db.select().from(articles).where(eq(articles.slug, slug));
    return article;
  }

  async createArticle(insertArticle: InsertArticle): Promise<Article> {
    const [article] = await db.insert(articles).values(insertArticle).returning();
    return article;
  }

  async deleteArticle(id: number): Promise<void> {
    await db.delete(articles).where(eq(articles.id, id));
  }

  verifyAdminPassword(password: string): boolean {
    // Simple env var check as requested
    // Default to 'admin123' if not set for dev convenience
    const adminPass = process.env.ADMIN_PASSWORD || 'admin123';
    return password === adminPass;
  }
}

export const storage = new DatabaseStorage();
