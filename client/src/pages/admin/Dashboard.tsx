import { useAdminVerify } from "@/hooks/use-auth";
import { useLocation, Link } from "wouter";
import { Loader2, Plus, LayoutDashboard, FileText, Mic, Globe } from "lucide-react";
import { useEffect } from "react";
import { useSermons } from "@/hooks/use-sermons";
import { useCreateSermon } from "@/hooks/use-sermons";
import { useImportArticle } from "@/hooks/use-articles";

export default function AdminDashboard() {
  const { data: auth, isLoading } = useAdminVerify();
  const [, setLocation] = useLocation();
  const { data: sermons } = useSermons();

  useEffect(() => {
    if (!isLoading && !auth?.success) {
      setLocation("/admin/login");
    }
  }, [auth, isLoading, setLocation]);

  if (isLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;

  if (!auth?.success) return null;

  return (
    <div className="min-h-screen bg-secondary/20 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border hidden md:flex flex-col p-6">
        <div className="mb-10 flex items-center gap-2 font-display font-bold text-xl">
          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">A</div>
          Admin
        </div>
        
        <nav className="space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-medium">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl font-medium transition-colors">
            <Mic className="w-5 h-5" /> Sermons
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl font-medium transition-colors">
            <FileText className="w-5 h-5" /> Articles
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl font-medium transition-colors">
            <Globe className="w-5 h-5" /> Importer
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-display">Dashboard</h1>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" /> New Sermon
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
            <h3 className="text-muted-foreground text-sm font-medium mb-2">Total Sermons</h3>
            <p className="text-3xl font-bold">{sermons?.length || 0}</p>
          </div>
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
            <h3 className="text-muted-foreground text-sm font-medium mb-2">Total Articles</h3>
            <p className="text-3xl font-bold">12</p>
          </div>
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
            <h3 className="text-muted-foreground text-sm font-medium mb-2">Storage Used</h3>
            <p className="text-3xl font-bold">1.2 GB</p>
          </div>
        </div>

        {/* Recent List */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border flex justify-between items-center">
             <h3 className="font-bold">Recent Sermons</h3>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-secondary/50 text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-medium">Title</th>
                <th className="px-6 py-3 font-medium">Monk</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sermons?.map((sermon) => (
                <tr key={sermon.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4 font-medium">{sermon.titleEn || sermon.titleSi}</td>
                  <td className="px-6 py-4 text-muted-foreground">{sermon.monk}</td>
                  <td className="px-6 py-4 text-muted-foreground">{sermon.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:underline">Edit</button>
                  </td>
                </tr>
              ))}
              {(!sermons || sermons.length === 0) && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">No sermons found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
