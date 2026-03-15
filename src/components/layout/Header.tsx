import { Link } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { Menu, Search } from 'lucide-react';
import { useState } from 'react';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-serif text-2xl font-bold tracking-tight">
            Topic Compass
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link to="/articles" className="hover:text-foreground transition-colors">Articles</Link>
            <Link to="/topics" className="hover:text-foreground transition-colors">Topics</Link>
            <div className="relative group">
              <Link to="/tools" className="hover:text-foreground transition-colors flex items-center gap-1">
                Tools
              </Link>
              <div className="absolute top-full left-0 pt-4 hidden group-hover:block">
                <div className="bg-card border rounded-xl shadow-lg p-2 min-w-[200px] flex flex-col gap-1">
                  <Link to="/calculators" className="px-4 py-2 hover:bg-accent rounded-lg text-foreground transition-colors">Calculators</Link>
                  <Link to="/tools/ai" className="px-4 py-2 hover:bg-accent rounded-lg text-foreground transition-colors">AI Tools</Link>
                  <Link to="/tools/productivity" className="px-4 py-2 hover:bg-accent rounded-lg text-foreground transition-colors">Productivity</Link>
                  <Link to="/tools/developer" className="px-4 py-2 hover:bg-accent rounded-lg text-foreground transition-colors">Developer Tools</Link>
                </div>
              </div>
            </div>
            <Link to="/collections" className="hover:text-foreground transition-colors">Collections</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <Search className="h-4 w-4" />
            <span>Search</span>
          </button>
          <ThemeToggle />
          <button 
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  );
}
