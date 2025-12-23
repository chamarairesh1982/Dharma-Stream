import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertSermonSchema, type Sermon } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Loader2 } from "lucide-react";

interface SermonFormProps {
  sermon?: Sermon;
  isPending: boolean;
  onSubmit: (data: any) => Promise<void>;
  onClose: () => void;
}

export function SermonForm({ sermon, isPending, onSubmit, onClose }: SermonFormProps) {
  const schema = z.object({
    titleSi: z.string().min(1, "Sinhala title is required"),
    titleEn: z.string().optional().default(""),
    monk: z.string().min(1, "Monk name is required"),
    date: z.string().min(1, "Date is required"),
    category: z.string().optional().default(""),
    series: z.string().optional().default(""),
    audioUrl: z.string().optional().default(""),
    youtubeUrl: z.string().optional().default(""),
    transcriptSi: z.string().optional().default(""),
    transcriptEn: z.string().optional().default(""),
    duration: z.string().optional().default(""),
    slug: z.string().min(1, "Slug is required"),
  });

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: sermon || {
      titleSi: "",
      titleEn: "",
      monk: "",
      date: new Date().toISOString().split("T")[0],
      category: "",
      audioUrl: "",
      youtubeUrl: "",
      transcriptSi: "",
      transcriptEn: "",
      duration: "",
      slug: "",
      series: "",
    },
  });

  const handleSubmit = async (data: any) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="titleSi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Sinhala Title</FormLabel>
              <FormControl>
                <Input placeholder="Sinhala title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="titleEn"
          render={({ field }) => (
            <FormItem>
              <FormLabel>English Title</FormLabel>
              <FormControl>
                <Input placeholder="English title (optional)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="monk"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Monk</FormLabel>
              <FormControl>
                <Input placeholder="Monk name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Date</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <FormControl>
                <Input placeholder="Category" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="duration"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Duration</FormLabel>
              <FormControl>
                <Input placeholder="HH:MM:SS" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="audioUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Audio URL</FormLabel>
              <FormControl>
                <Input placeholder="https://..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="youtubeUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>YouTube URL</FormLabel>
              <FormControl>
                <Input placeholder="https://..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Slug</FormLabel>
              <FormControl>
                <Input placeholder="slug-for-url" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="series"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Series</FormLabel>
              <FormControl>
                <Input placeholder="Series name (optional)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="transcriptSi"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Sinhala Transcript</FormLabel>
            <FormControl>
              <Textarea placeholder="Sinhala transcript" className="min-h-32" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="transcriptEn"
        render={({ field }) => (
          <FormItem>
            <FormLabel>English Transcript</FormLabel>
            <FormControl>
              <Textarea placeholder="English transcript (optional)" className="min-h-32" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isPending} className="flex items-center gap-2">
          {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
          {sermon ? "Update Sermon" : "Create Sermon"}
        </Button>
      </div>
    </form>
  );
}
