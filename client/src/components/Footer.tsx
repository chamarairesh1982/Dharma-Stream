import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2v20M2 12h20" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg">Noble Path</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Sharing the timeless wisdom of the Buddha for the modern world. May all beings be well and happy.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-foreground">Discover</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/sermons" className="hover:text-primary transition-colors">Latest Sermons</Link></li>
              <li><Link href="/sermons?category=meditation" className="hover:text-primary transition-colors">Meditation</Link></li>
              <li><Link href="/sermons?category=sutta" className="hover:text-primary transition-colors">Sutta Study</Link></li>
              <li><Link href="/articles" className="hover:text-primary transition-colors">Dhamma Articles</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-foreground">Community</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Donate</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Events</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-foreground">Languages</h4>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-white border border-border rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-colors">
                English
              </button>
              <button className="px-3 py-1.5 bg-white border border-border rounded-lg text-sm font-medium font-sinhala hover:border-primary hover:text-primary transition-colors">
                සිංහල
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Noble Path. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
