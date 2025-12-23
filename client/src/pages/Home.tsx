import { useSermons } from "@/hooks/use-sermons";
import { SermonCard } from "@/components/SermonCard";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Headphones, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: sermons, isLoading } = useSermons();
  
  // Fake featured sermon logic - in real app, query backend for featured=true
  const featuredSermon = sermons?.[0];
  const recentSermons = sermons?.slice(1, 4) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-20 px-4 md:px-6 container mx-auto">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              Namo Tassa Bhagavato Arahato Samma Sambuddhassa
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-foreground text-balance">
              Find Peace in the <span className="text-gradient">Dhamma</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
              Explore a curated collection of bilingual Buddhist sermons, translations, and articles designed to bring clarity and calm to your mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sermons" className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2">
                Browse Sermons <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/about" className="px-8 py-3.5 rounded-full bg-white text-foreground border border-border shadow-sm hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Featured Content */}
        {isLoading ? (
          <div className="h-[400px] w-full bg-muted animate-pulse rounded-3xl" />
        ) : featuredSermon ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <SermonCard sermon={featuredSermon} featured />
          </motion.div>
        ) : null}
      </section>

      {/* Features Grid */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-card rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Audio Sermons</h3>
              <p className="text-muted-foreground leading-relaxed">
                Listen to clear, high-quality recordings of renowned masters explaining deep concepts in simple language.
              </p>
            </div>
            <div className="p-8 bg-card rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Bilingual Transcripts</h3>
              <p className="text-muted-foreground leading-relaxed">
                Follow along with English and Sinhala text to improve your understanding of Dhamma terms.
              </p>
            </div>
            <div className="p-8 bg-card rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">Curated Topics</h3>
              <p className="text-muted-foreground leading-relaxed">
                Collections organized by topic: Meditation, Metta, Kamma, and dependent origination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Sermons */}
      <section className="py-20 container mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">Latest Updates</h2>
            <p className="text-muted-foreground">New teachings added to our library</p>
          </div>
          <Link href="/sermons" className="hidden md:flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-[300px] bg-muted animate-pulse rounded-2xl" />
            ))
          ) : (
            recentSermons.map((sermon) => (
              <SermonCard key={sermon.id} sermon={sermon} />
            ))
          )}
        </div>

        <div className="mt-8 md:hidden text-center">
          <Link href="/sermons" className="inline-flex items-center gap-2 text-primary font-semibold">
            View All Sermons <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Quote/CTA */}
      <section className="py-24 bg-foreground text-background text-center px-4">
        <div className="max-w-3xl mx-auto">
          <BookOpen className="w-12 h-12 mx-auto mb-8 text-primary opacity-80" />
          <blockquote className="text-3xl md:text-4xl font-display font-medium leading-relaxed mb-8">
            "Better than a thousand hollow words is one word that brings peace."
          </blockquote>
          <cite className="text-lg text-white/60 not-italic block mb-12">— Dhammapada</cite>
          
          <Link href="/sermons" className="inline-block px-10 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-bold text-lg shadow-lg shadow-primary/20 transition-all">
            Start Listening
          </Link>
        </div>
      </section>
    </div>
  );
}
