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
        credentials: "include",
      });

      if (!res.ok) throw new Error('Invalid password');
      return api.admin.login.responses[200].parse(await res.json());
    },
  });
}

// GET /api/admin/verify - Check if session is valid
export function useAdminVerify() {
  return useQuery({
    queryKey: ['admin-verify'],
    queryFn: async () => {
      const res = await fetch(api.admin.verify.path, { credentials: "include" });
      if (!res.ok) return { success: false };
      return api.admin.verify.responses[200].parse(await res.json());
    },
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
