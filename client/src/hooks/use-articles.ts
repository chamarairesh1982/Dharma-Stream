import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type CreateArticleRequest, type ImportRequest } from "@shared/routes";

// GET /api/articles
export function useArticles(search?: string) {
  return useQuery({
    queryKey: [api.articles.list.path, search],
    queryFn: async () => {
      const url = search 
        ? `${api.articles.list.path}?q=${encodeURIComponent(search)}`
        : api.articles.list.path;
        
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch articles');
      return api.articles.list.responses[200].parse(await res.json());
    },
  });
}

// GET /api/articles/:slug
export function useArticle(slug: string) {
  return useQuery({
    queryKey: [api.articles.get.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.articles.get.path, { slug });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error('Failed to fetch article');
      return api.articles.get.responses[200].parse(await res.json());
    },
    enabled: !!slug,
  });
}

// POST /api/import/article (Import Tool)
export function useImportArticle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: ImportRequest) => {
      const validated = api.import.article.input.parse(data);
      const res = await fetch(api.import.article.path, {
        method: api.import.article.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.import.article.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error('Failed to import article');
      }
      return api.import.article.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.articles.list.path] });
    },
  });
}

// DELETE /api/articles/:id
export function useDeleteArticle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.articles.delete.path, { id });
      const res = await fetch(url, { 
        method: api.articles.delete.method, 
        credentials: "include" 
      });
      if (!res.ok) throw new Error('Failed to delete article');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.articles.list.path] });
    },
  });
}
