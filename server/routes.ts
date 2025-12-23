
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { InsertSermon, InsertArticle } from "@shared/schema";
// We will need these packages later
// import * as cheerio from "cheerio";
// import TurndownService from "turndown";

// Simple session middleware mock
const requireAuth = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(" ")[1];
  // In a real app we'd verify the token. 
  // For this "env var password" simple requirement, we'll just check if a header exists 
  // that implies they logged in successfully previously.
  // Ideally we should use a session or JWT. 
  // Let's rely on a simple custom header 'X-Admin-Token' for this simple scope
  if (req.headers['x-admin-token'] === 'valid-admin-token') {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // --- Admin Auth ---
  app.post(api.admin.login.path, (req, res) => {
    const { password } = req.body;
    if (storage.verifyAdminPassword(password)) {
      // Return a dummy token for our simple requireAuth middleware
      res.json({ success: true, token: 'valid-admin-token' });
    } else {
      res.status(401).json({ message: "Invalid password" });
    }
  });

  app.get(api.admin.verify.path, requireAuth, (req, res) => {
    res.json({ success: true });
  });

  // --- Sermons ---
  app.get(api.sermons.list.path, async (req, res) => {
    const params = {
      q: req.query.q as string,
      speaker: req.query.speaker as string,
      category: req.query.category as string,
    };
    const results = await storage.getSermons(params);
    res.json(results);
  });

  app.get(api.sermons.get.path, async (req, res) => {
    const sermon = await storage.getSermonBySlug(req.params.slug);
    if (!sermon) {
      return res.status(404).json({ message: "Sermon not found" });
    }
    res.json(sermon);
  });

  app.post(api.sermons.create.path, requireAuth, async (req, res) => {
    try {
      const input = api.sermons.create.input.parse(req.body);
      const sermon = await storage.createSermon(input);
      res.status(201).json(sermon);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.put(api.sermons.update.path, requireAuth, async (req, res) => {
    try {
      const input = api.sermons.update.input.parse(req.body);
      const sermon = await storage.updateSermon(Number(req.params.id), input);
      res.json(sermon);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.delete(api.sermons.delete.path, requireAuth, async (req, res) => {
    await storage.deleteSermon(Number(req.params.id));
    res.status(204).send();
  });

  // --- Articles ---
  app.get(api.articles.list.path, async (req, res) => {
    const results = await storage.getArticles({ q: req.query.q as string });
    res.json(results);
  });

  app.get(api.articles.get.path, async (req, res) => {
    const article = await storage.getArticleBySlug(req.params.slug);
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json(article);
  });

  app.post(api.articles.create.path, requireAuth, async (req, res) => {
    try {
      const input = api.articles.create.input.parse(req.body);
      const article = await storage.createArticle(input);
      res.status(201).json(article);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.delete(api.articles.delete.path, requireAuth, async (req, res) => {
    await storage.deleteArticle(Number(req.params.id));
    res.status(204).send();
  });

  // --- Importer ---
  app.post(api.import.article.path, requireAuth, async (req, res) => {
    try {
      const { url, confirmedPermission } = req.body;

      if (!confirmedPermission) {
        // Link-out mode: just verify URL reachable? 
        // For now we just return success but no content, frontend should prompt to save as external link
        return res.json({ 
          success: true, 
          message: "Permission not granted. Please save as external link manually." 
        });
      }

      // Dynamic import
      // We will install these packages after requirements.md
      const cheerio = await import("cheerio");
      const TurndownService = (await import("turndown")).default;

      const response = await fetch(url);
      const html = await response.text();
      const $ = cheerio.load(html);

      // Simple heuristic for puredhamma.net
      // Title is usually h1.entry-title
      const title = $('h1.entry-title').text().trim() || $('title').text().trim();
      
      // Content is usually .entry-content
      const contentHtml = $('.entry-content').html() || $('body').html() || "";

      const turndownService = new TurndownService();
      const markdown = turndownService.turndown(contentHtml);

      // Create article in DB
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const articleData: InsertArticle = {
        title,
        slug: `${slug}-${Date.now()}`, // Ensure uniqueness
        content: markdown,
        sourceUrl: url,
        canonicalUrl: url,
        isImported: true
      };

      const article = await storage.createArticle(articleData);
      
      res.json({ success: true, data: article });

    } catch (err) {
      console.error("Import error:", err);
      res.status(500).json({ message: "Failed to import article" });
    }
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingSermons = await storage.getSermons();
  if (existingSermons.length === 0) {
    const demoSermons: InsertSermon[] = [
      {
        slug: "sermon-1",
        titleSi: "නිවනේ සැප",
        titleEn: "The Bliss of Nibbana",
        monk: "Ven. Koralayagama Abhaya Thero",
        category: "Dhamma",
        date: "2023-10-15",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Demo
        transcriptSi: "නිවන යනු කුමක්ද? එය වචනයෙන් විස්තර කළ නොහැකි...",
        duration: "45:00",
        featuredImage: "https://images.unsplash.com/photo-1520692873463-e999c009d77d?w=800&q=80"
      },
      {
        slug: "sermon-2",
        titleSi: "ධම්මචක්කප්පවත්තන සූත්‍රය",
        titleEn: "Dhammacakkappavattana Sutta",
        monk: "Ven. Nauyane Ariyadhamma Thero",
        category: "Sutta",
        date: "2023-09-20",
        youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Demo placeholder
        transcriptSi: "එවං මෙ සුතං...",
        duration: "1:20:00",
        featuredImage: "https://images.unsplash.com/photo-1542452377-6289d06b5278?w=800&q=80"
      }
    ];

    for (const s of demoSermons) {
      await storage.createSermon(s);
    }
  }

  const existingArticles = await storage.getArticles();
  if (existingArticles.length === 0) {
    const demoArticles: InsertArticle[] = [
      {
        slug: "four-noble-truths",
        title: "The Four Noble Truths",
        content: "# The Four Noble Truths\n\n1. Dukkha\n2. Samudaya\n3. Nirodha\n4. Magga",
        sourceUrl: "Manual"
      }
    ];

    for (const a of demoArticles) {
      await storage.createArticle(a);
    }
  }
}
