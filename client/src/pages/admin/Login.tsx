import { useAdminLogin } from "@/hooks/use-auth";
import { useState } from "react";
import { useLocation } from "wouter";
import { Loader2, Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const loginMutation = useAdminLogin();
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginMutation.mutateAsync({ password });
      setLocation("/admin/dashboard");
    } catch (err) {
      setError("Invalid password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
           <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
             <Lock className="w-8 h-8" />
           </div>
           <h1 className="text-3xl font-display font-bold">Admin Access</h1>
           <p className="text-muted-foreground">Enter your password to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card p-8 rounded-2xl shadow-lg border border-border">
          <div className="space-y-4">
             <div>
               <label className="block text-sm font-medium mb-2">Password</label>
               <input 
                 type="password" 
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                 placeholder="••••••••"
                 required
               />
             </div>
             
             {error && <p className="text-destructive text-sm">{error}</p>}
             
             <button 
               type="submit" 
               disabled={loginMutation.isPending}
               className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
             >
               {loginMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
               Login
             </button>
          </div>
        </form>
      </div>
    </div>
  );
}
