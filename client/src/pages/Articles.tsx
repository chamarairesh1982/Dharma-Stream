import { useArticles } from "@/hooks/use-articles";
import { Link, useLocation } from "wouter";
import { Loader2, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Articles() {
  const { data: articles, isLoading } = useArticles();
  const { language } = useLanguage();
  const [location] = useLocation();

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Articles & Translations</h1>
          <p className="text-muted-foreground text-lg mb-12">
            Written teachings, sutta translations, and study guides for deeper understanding.
          </p>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="space-y-8">
              {articles?.map((article) => {
                const prefix = language === "en" ? "/en" : "";
                return (
                <Link key={article.id} href={`${prefix}/articles/${article.slug}`} className="group block bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md hover:border-primary/20 transition-all">
                  <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold font-display group-hover:text-primary transition-colors mb-2">
                        {article.title}
                      </h2>
                      <p className="text-muted-foreground line-clamp-2 max-w-2xl mb-4">
                        {/* Preview of content - just removing markdown symbols for now roughly */}
                        {article.content.replace(/[#*`]/g, '').slice(0, 150)}...
                      </p>
                      <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
                        <span>Reading time: 5 mins</span>
                        <span className="w-1 h-1 bg-muted-foreground/30 rounded-full" />
                        <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="md:opacity-0 md:-translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      <span className="inline-flex items-center gap-2 text-primary font-semibold">
                        Read Article <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
              })}

              {articles?.length === 0 && (
                 <p className="text-center text-muted-foreground py-12">{language === "en" ? "No articles found." : "ලිපි නොමැත."}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
