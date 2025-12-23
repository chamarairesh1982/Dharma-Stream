import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type CreateSermonRequest, type UpdateSermonRequest, type SearchQueryParams } from "@shared/routes";

// GET /api/sermons
export function useSermons(params?: SearchQueryParams) {
  return useQuery({
    queryKey: [api.sermons.list.path, params],
    queryFn: async () => {
      const url = params 
        ? `${api.sermons.list.path}?${new URLSearchParams(params as Record<string, string>)}`
        : api.sermons.list.path;
      
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch sermons');
      return api.sermons.list.responses[200].parse(await res.json());
    },
  });
}

// GET /api/sermons/:slug
export function useSermon(slug: string) {
  return useQuery({
    queryKey: [api.sermons.get.path, slug],
    queryFn: async () => {
      const url = buildUrl(api.sermons.get.path, { slug });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error('Failed to fetch sermon');
      return api.sermons.get.responses[200].parse(await res.json());
    },
    enabled: !!slug,
  });
}

// POST /api/sermons
export function useCreateSermon() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateSermonRequest) => {
      const validated = api.sermons.create.input.parse(data);
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      const token = typeof window !== 'undefined' ? localStorage.getItem('admin-token') : null;
      if (token) {
        headers['X-Admin-Token'] = token;
      }
      
      const res = await fetch(api.sermons.create.path, {
        method: api.sermons.create.method,
        headers,
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.sermons.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error('Failed to create sermon');
      }
      return api.sermons.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.sermons.list.path] });
    },
  });
}

// PUT /api/sermons/:id
export function useUpdateSermon() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & UpdateSermonRequest) => {
      const validated = api.sermons.update.input.parse(updates);
      const url = buildUrl(api.sermons.update.path, { id });
      
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      const token = typeof window !== 'undefined' ? localStorage.getItem('admin-token') : null;
      if (token) {
        headers['X-Admin-Token'] = token;
      }
      
      const res = await fetch(url, {
        method: api.sermons.update.method,
        headers,
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        throw new Error('Failed to update sermon');
      }
      return api.sermons.update.responses[200].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.sermons.list.path] });
      // Invalidate detail view if we knew the slug, but we don't here easily without looking up.
      // Better to invalidate everything related to sermons for safety or refetch specific key if possible.
    },
  });
}

// DELETE /api/sermons/:id
export function useDeleteSermon() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.sermons.delete.path, { id });
      const headers: Record<string, string> = {};
      const token = typeof window !== 'undefined' ? localStorage.getItem('admin-token') : null;
      if (token) {
        headers['X-Admin-Token'] = token;
      }
      
      const res = await fetch(url, { 
        method: api.sermons.delete.method,
        headers,
        credentials: "include" 
      });
      
      if (!res.ok) throw new Error('Failed to delete sermon');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.sermons.list.path] });
    },
  });
}
