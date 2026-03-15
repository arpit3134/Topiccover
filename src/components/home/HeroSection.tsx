import { Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function HeroSection() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <section className="relative overflow-hidden bg-muted/30 py-20 lg:py-32">
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl mb-6">
          Discover the tools and stories that shape your world.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12">
          A curated collection of editorial insights, premium resources, and powerful calculators to help you navigate complex topics.
        </p>
        
        <form onSubmit={handleSearch} className="w-full max-w-2xl relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, tools, calculators..."
            className="w-full h-16 pl-14 pr-32 rounded-full border-2 border-border bg-background text-lg shadow-sm focus:border-primary focus:ring-0 transition-all outline-none"
          />
          <button
            type="submit"
            className="absolute right-2 top-2 bottom-2 px-6 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Search
          </button>
        </form>
        
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
          <span className="font-medium">Popular:</span>
          <a href="/calculators/finance" className="hover:text-foreground transition-colors">Finance Calculators</a>
          <span className="hidden sm:inline">•</span>
          <a href="/articles/ai" className="hover:text-foreground transition-colors">AI Trends</a>
          <span className="hidden sm:inline">•</span>
          <a href="/tools/productivity" className="hover:text-foreground transition-colors">Productivity Tools</a>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-[60%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-3xl" />
      </div>
    </section>
  );
}
