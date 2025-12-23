import { useSermon } from "@/hooks/use-sermons";
import { useParams, Link } from "wouter";
import { AudioPlayer } from "@/components/AudioPlayer";
import { Loader2, ArrowLeft, Calendar, User, Tag, Share2, BookOpen } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import { useState } from "react";
import { clsx } from "clsx";

export default function SermonDetail() {
  const { slug } = useParams();
  const { data: sermon, isLoading } = useSermon(slug || "");
  const [fontSize, setFontSize] = useState(18); // px

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!sermon) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Sermon not found</h1>
        <Link href="/sermons" className="text-primary hover:underline">Back to Library</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <Link href="/sermons" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Library
        </Link>

        {/* Header Content */}
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
               <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full">
                 {sermon.category || "Dhamma Talk"}
               </span>
               <span className="text-muted-foreground text-sm flex items-center gap-1">
                 <Calendar className="w-3 h-3" /> {sermon.date}
               </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight mb-4">
              {sermon.titleEn || sermon.titleSi}
            </h1>
            {sermon.titleEn && sermon.titleSi && (
               <h2 className="text-2xl font-sinhala text-muted-foreground mb-6">
                 {sermon.titleSi}
               </h2>
            )}

            <div className="flex flex-wrap gap-6 text-sm text-foreground/80 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                   <User className="w-4 h-4" />
                </div>
                <span>{sermon.monk}</span>
              </div>
              <button className="flex items-center gap-2 hover:text-primary transition-colors">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                   <Share2 className="w-4 h-4" />
                </div>
                <span>Share</span>
              </button>
            </div>
          </div>
          
          {/* Featured Image - Right Side (Desktop) */}
          <div className="md:col-span-1">
             <div className="aspect-[4/5] md:aspect-square bg-secondary rounded-2xl overflow-hidden shadow-lg rotate-1 hover:rotate-0 transition-transform duration-500">
               {sermon.featuredImage ? (
                 <img src={sermon.featuredImage} alt="Cover" className="w-full h-full object-cover" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5 text-primary/30">
                   <BookOpen className="w-16 h-16" />
                 </div>
               )}
             </div>
          </div>
        </div>

        {/* Audio Player Sticky/Prominent */}
        {sermon.audioUrl && (
          <div className="sticky top-24 z-30 mb-16">
            <AudioPlayer url={sermon.audioUrl} title={sermon.titleEn || "Audio Track"} />
          </div>
        )}

        {/* Content Tabs / Transcript */}
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-8">
             <div className="flex items-center justify-between mb-6 border-b border-border pb-4">
               <h3 className="text-xl font-bold font-display flex items-center gap-2">
                 <BookOpen className="w-5 h-5 text-primary" /> Transcript
               </h3>
               
               {/* Font Controls */}
               <div className="flex items-center gap-2 bg-secondary/50 rounded-lg p-1">
                 <button 
                   onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                   className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-colors font-serif text-sm"
                 >A-</button>
                 <span className="text-xs text-muted-foreground w-4 text-center">{fontSize}</span>
                 <button 
                   onClick={() => setFontSize(Math.min(24, fontSize + 2))}
                   className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-colors font-serif text-lg"
                 >A+</button>
               </div>
             </div>

             <div 
               className="prose prose-stone dark:prose-invert max-w-none prose-headings:font-display prose-p:leading-relaxed prose-li:marker:text-primary"
               style={{ fontSize: `${fontSize}px` }}
             >
               {sermon.transcriptSi && (
                 <div className="font-sinhala mb-10 p-6 bg-secondary/20 rounded-2xl border border-secondary">
                   <ReactMarkdown>{sermon.transcriptSi}</ReactMarkdown>
                 </div>
               )}
               
               {sermon.transcriptEn ? (
                 <ReactMarkdown>{sermon.transcriptEn}</ReactMarkdown>
               ) : (
                 <p className="text-muted-foreground italic">No English transcript available for this sermon.</p>
               )}
             </div>
          </div>

          <div className="md:col-span-4 space-y-8">
            <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
              <h4 className="font-bold mb-4 font-display">Related Tags</h4>
              <div className="flex flex-wrap gap-2">
                {['Mindfulness', 'Metta', 'Sutta', 'Beginner', 'Advanced'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <h4 className="font-bold mb-2 text-primary font-display">Support This Project</h4>
              <p className="text-sm text-muted-foreground mb-4">Help us digitize more sermons and translate them for the world.</p>
              <button className="w-full py-2 bg-primary text-primary-foreground rounded-xl font-medium text-sm hover:shadow-lg transition-all">
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
