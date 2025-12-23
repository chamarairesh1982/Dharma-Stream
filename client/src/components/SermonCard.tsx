import { Link } from "wouter";
import { Play, Calendar, User, Clock } from "lucide-react";
import { clsx } from "clsx";
import type { Sermon } from "@shared/schema";

interface SermonCardProps {
  sermon: Sermon;
  featured?: boolean;
}

export function SermonCard({ sermon, featured = false }: SermonCardProps) {
  // Use a nice placeholder gradient if no image
  const hasImage = !!sermon.featuredImage;

  if (featured) {
    return (
      <Link href={`/sermons/${sermon.slug}`} className="group block relative w-full overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 ease-out">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
        
        {/* Featured Image Background */}
        <div className="h-[400px] md:h-[500px] w-full bg-neutral-900 relative">
          {hasImage ? (
            <img 
              src={sermon.featuredImage!} 
              alt={sermon.titleEn || sermon.titleSi} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center opacity-50">
              <span className="text-white/20 text-6xl font-display italic">Dhamma</span>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20">
          <span className="inline-block px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-full mb-4 backdrop-blur-sm">
            Featured Sermon
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 font-display leading-tight">
            {sermon.titleEn || sermon.titleSi}
          </h2>
          {sermon.titleEn && sermon.titleSi && (
            <h3 className="text-xl md:text-2xl text-white/80 font-sinhala mb-6">
              {sermon.titleSi}
            </h3>
          )}
          
          <div className="flex flex-wrap gap-6 text-white/70 text-sm font-medium">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              {sermon.monk}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {sermon.date}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {sermon.duration || "Unknown duration"}
            </div>
          </div>

          <div className="mt-8 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <span className="inline-flex items-center gap-2 text-primary-foreground font-semibold border-b-2 border-primary pb-0.5">
              Listen Now <Play className="w-4 h-4 fill-current" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/sermons/${sermon.slug}`} className="group block h-full">
      <div className="bg-card h-full rounded-2xl overflow-hidden shadow-sm border border-border/50 hover:shadow-xl hover:-translate-y-1 hover:border-border transition-all duration-300 flex flex-col">
        {/* Card Image */}
        <div className="aspect-video w-full bg-secondary/30 relative overflow-hidden">
          {hasImage ? (
            <img 
              src={sermon.featuredImage!} 
              alt={sermon.titleEn || sermon.titleSi} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
             <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10">
               <Play className="w-12 h-12 text-primary/20" />
             </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm transform scale-75 group-hover:scale-100 transition-transform">
              <Play className="w-5 h-5 text-primary ml-1 fill-current" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
            <span className="px-2 py-0.5 bg-secondary rounded-full font-medium text-secondary-foreground">
              {sermon.category || "Dhamma"}
            </span>
            <span className="w-1 h-1 bg-muted-foreground/30 rounded-full" />
            <span>{sermon.date}</span>
          </div>

          <h3 className="text-lg font-semibold font-display text-foreground leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-2">
            {sermon.titleEn || sermon.titleSi}
          </h3>
          {sermon.titleEn && sermon.titleSi && (
            <h4 className="text-sm text-muted-foreground font-sinhala line-clamp-1 mb-2">
              {sermon.titleSi}
            </h4>
          )}

          <div className="mt-auto pt-4 flex items-center justify-between text-xs text-muted-foreground border-t border-border/50">
             <div className="flex items-center gap-1.5">
               <User className="w-3.5 h-3.5" />
               <span className="line-clamp-1">{sermon.monk}</span>
             </div>
             {sermon.duration && (
               <div className="flex items-center gap-1.5">
                 <Clock className="w-3.5 h-3.5" />
                 <span>{sermon.duration}</span>
               </div>
             )}
          </div>
        </div>
      </div>
    </Link>
  );
}
