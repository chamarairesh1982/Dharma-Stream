import { useAdminVerify } from "@/hooks/use-auth";
import { useLocation, Link } from "wouter";
import { Loader2, Plus, LayoutDashboard, FileText, Mic, Globe, Edit2, Trash2, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useSermons, useCreateSermon, useUpdateSermon, useDeleteSermon } from "@/hooks/use-sermons";
import { useImportArticle } from "@/hooks/use-articles";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SermonForm } from "@/components/admin/SermonForm";
import { Button } from "@/components/ui/button";
import { type Sermon } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { data: auth, isLoading } = useAdminVerify();
  const [, setLocation] = useLocation();
  const { data: sermons, refetch } = useSermons();
  const createMutation = useCreateSermon();
  const updateMutation = useUpdateSermon();
  const deleteMutation = useDeleteSermon();
  const { toast } = useToast();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingSermon, setEditingSermon] = useState<Sermon | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !auth?.success) {
      setLocation("/admin/login");
    }
  }, [auth, isLoading, setLocation]);

  if (isLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  if (!auth?.success) return null;

  const handleCreate = async (data: any) => {
    try {
      await createMutation.mutateAsync(data);
      toast({ title: "Success", description: "Sermon created successfully" });
      setIsCreateOpen(false);
      await refetch();
    } catch (err: any) {
      toast({ title: "Error", description: err?.message || "Failed to create sermon", variant: "destructive" });
    }
  };

  const handleUpdate = async (data: any) => {
    if (!editingSermon) return;
    try {
      await updateMutation.mutateAsync({ id: editingSermon.id, ...data });
      toast({ title: "Success", description: "Sermon updated successfully" });
      setIsEditOpen(false);
      setEditingSermon(null);
      await refetch();
    } catch (err: any) {
      toast({ title: "Error", description: err?.message || "Failed to update sermon", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteMutation.mutateAsync(id);
      toast({ title: "Success", description: "Sermon deleted successfully" });
      await refetch();
    } catch (err: any) {
      toast({ title: "Error", description: err?.message || "Failed to delete sermon", variant: "destructive" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin-token');
    setLocation("/admin/login");
  };

  return (
    <div className="min-h-screen bg-secondary/20 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border hidden md:flex flex-col p-6">
        <div className="mb-10 flex items-center gap-2 font-display font-bold text-xl">
          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">A</div>
          Admin
        </div>
        
        <nav className="space-y-2 flex-1">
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

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl font-medium transition-colors w-full"
        >
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-display">Dashboard</h1>
          <Button onClick={() => setIsCreateOpen(true)} className="flex items-center gap-2">
            <Plus className="w-4 h-4" /> New Sermon
          </Button>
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
                  <td className="px-6 py-4 text-right flex gap-2 justify-end">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingSermon(sermon);
                        setIsEditOpen(true);
                      }}
                      className="flex items-center gap-1"
                    >
                      <Edit2 className="w-3 h-3" /> Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(sermon.id)}
                      className="flex items-center gap-1 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-3 h-3" /> Delete
                    </Button>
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

      {/* Create Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Create New Sermon</DialogTitle>
            <DialogDescription>Add a new sermon to the database</DialogDescription>
          </DialogHeader>
          <SermonForm
            isPending={createMutation.isPending}
            onSubmit={handleCreate}
            onClose={() => setIsCreateOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit Sermon</DialogTitle>
            <DialogDescription>Update sermon details</DialogDescription>
          </DialogHeader>
          {editingSermon && (
            <SermonForm
              sermon={editingSermon}
              isPending={updateMutation.isPending}
              onSubmit={handleUpdate}
              onClose={() => {
                setIsEditOpen(false);
                setEditingSermon(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
