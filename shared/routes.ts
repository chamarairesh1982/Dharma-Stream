
import { z } from 'zod';
import { insertSermonSchema, insertArticleSchema, sermons, articles } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  // --- Admin ---
  admin: {
    login: {
      method: 'POST' as const,
      path: '/api/admin/login',
      input: z.object({ password: z.string() }),
      responses: {
        200: z.object({ success: z.boolean(), token: z.string().optional() }),
        401: errorSchemas.unauthorized,
      },
    },
    verify: {
      method: 'GET' as const,
      path: '/api/admin/verify',
      responses: {
        200: z.object({ success: z.boolean() }),
        401: errorSchemas.unauthorized,
      },
    }
  },

  // --- Sermons ---
  sermons: {
    list: {
      method: 'GET' as const,
      path: '/api/sermons',
      input: z.object({
        q: z.string().optional(),
        speaker: z.string().optional(),
        category: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof sermons.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/sermons/:slug',
      responses: {
        200: z.custom<typeof sermons.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/sermons',
      input: insertSermonSchema,
      responses: {
        201: z.custom<typeof sermons.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/sermons/:id',
      input: insertSermonSchema.partial(),
      responses: {
        200: z.custom<typeof sermons.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/sermons/:id',
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
  },

  // --- Articles ---
  articles: {
    list: {
      method: 'GET' as const,
      path: '/api/articles',
      input: z.object({
        q: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof articles.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/articles/:slug',
      responses: {
        200: z.custom<typeof articles.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/articles',
      input: insertArticleSchema,
      responses: {
        201: z.custom<typeof articles.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/articles/:id',
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
  },

  // --- Importer ---
  import: {
    article: {
      method: 'POST' as const,
      path: '/api/import/article',
      input: z.object({
        url: z.string().url(),
        confirmedPermission: z.boolean(),
      }),
      responses: {
        200: z.object({
          success: z.boolean(),
          data: z.custom<typeof articles.$inferSelect>().optional(),
          message: z.string().optional()
        }),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
        500: errorSchemas.internal,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

// Type Helpers
export type SermonResponse = z.infer<typeof api.sermons.get.responses[200]>;
export type ArticleResponse = z.infer<typeof api.articles.get.responses[200]>;
