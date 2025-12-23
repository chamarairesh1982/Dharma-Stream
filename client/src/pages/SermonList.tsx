import { useSermons } from "@/hooks/use-sermons";
import { SermonCard } from "@/components/SermonCard";
import { Search, Filter, Loader2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function SermonList() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: sermons, isLoading } = useSermons({ q: searchTerm });
  
  // Fake category filter for UI purposes - would hook into API in real app
  const categories = ["All", "Meditation", "Sutta", "Abhidhamma", "Metta"];
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Library</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Browse our complete collection of Dhamma talks. Filter by category or search for specific topics.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-start md:items-center justify-between">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                    : "bg-white border border-border text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search sermons..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : sermons && sermons.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {sermons.map((sermon) => (
              <SermonCard key={sermon.id} sermon={sermon} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-secondary/20 rounded-3xl border border-dashed border-border">
            <p className="text-muted-foreground text-lg">No sermons found matching your criteria.</p>
            <button 
              onClick={() => {setSearchTerm(""); setActiveCategory("All")}}
              className="mt-4 text-primary font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
