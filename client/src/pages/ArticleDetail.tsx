import { useArticle } from "@/hooks/use-articles";
import { useParams, Link } from "wouter";
import { Loader2, ArrowLeft } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import { useLanguage } from "@/context/LanguageContext";

export default function ArticleDetail() {
  const { slug } = useParams();
  const { data: article, isLoading } = useArticle(slug || "");
  const { language } = useLanguage();
  const prefix = language === "en" ? "/en" : "";

  if (isLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;
  if (!article) return <div className="h-screen flex flex-col items-center justify-center"><h1 className="text-2xl font-bold mb-4">Not found</h1><Link href={`${prefix}/articles`} className="text-primary">Back</Link></div>;

  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <article className="container mx-auto px-4 md:px-6 max-w-3xl">
        <Link href={`${prefix}/articles`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> {language === "en" ? "Back to Articles" : "ලිපි වෙත"}</Link>
        
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight text-balance">
            {article.title}
          </h1>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
             <span>Published on {new Date(article.createdAt).toLocaleDateString()}</span>
             {article.sourceUrl && (
               <>
                 <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                 <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary underline decoration-dotted">Source</a>
               </>
             )}
          </div>
        </header>

        <div className="prose prose-lg prose-stone dark:prose-invert mx-auto prose-headings:font-display prose-a:text-primary prose-img:rounded-xl">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>
      </article>
    </div>
  );
}
