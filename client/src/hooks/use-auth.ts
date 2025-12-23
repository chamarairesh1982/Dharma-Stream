import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type AdminLoginRequest } from "@shared/routes";

// POST /api/admin/login
export function useAdminLogin() {
  return useMutation({
    mutationFn: async (data: AdminLoginRequest) => {
      const res = await fetch(api.admin.login.path, {
        method: api.admin.login.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Invalid password');
      const result = api.admin.login.responses[200].parse(await res.json());
      
      // Store token in localStorage for subsequent requests
      if (result.token) {
        localStorage.setItem('admin-token', result.token);
      }
      
      return result;
    },
  });
}

// GET /api/admin/verify - Check if session is valid
export function useAdminVerify() {
  return useQuery({
    queryKey: ['admin-verify'],
    queryFn: async () => {
      const token = localStorage.getItem('admin-token');
      const headers: Record<string, string> = {};
      if (token) {
        headers['X-Admin-Token'] = token;
      }
      
      const res = await fetch(api.admin.verify.path, { headers });
      if (!res.ok) {
        localStorage.removeItem('admin-token');
        return { success: false };
      }
      return api.admin.verify.responses[200].parse(await res.json());
    },
    retry: false,
    staleTime: 1000 * 60 * 5,
  });
}
