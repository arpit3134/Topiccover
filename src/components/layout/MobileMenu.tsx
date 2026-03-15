import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden">
      <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-card p-6 shadow-lg sm:max-w-sm">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="font-serif text-2xl font-bold tracking-tight" onClick={onClose}>
            Topic Compass
          </Link>
          <button onClick={onClose} className="p-2 text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-6 text-lg font-medium">
          <Link to="/articles" className="hover:text-primary transition-colors" onClick={onClose}>Articles</Link>
          <Link to="/topics" className="hover:text-primary transition-colors" onClick={onClose}>Topics</Link>
          
          <div className="flex flex-col gap-4">
            <button 
              className="flex items-center justify-between hover:text-primary transition-colors text-left"
              onClick={() => setIsToolsOpen(!isToolsOpen)}
            >
              Tools
              <span className="text-sm text-muted-foreground">{isToolsOpen ? '-' : '+'}</span>
            </button>
            {isToolsOpen && (
              <div className="flex flex-col gap-4 pl-4 text-base text-muted-foreground border-l-2 border-border ml-2">
                <Link to="/calculators" className="hover:text-foreground transition-colors" onClick={onClose}>Calculators</Link>
                <Link to="/tools/ai" className="hover:text-foreground transition-colors" onClick={onClose}>AI Tools</Link>
                <Link to="/tools/productivity" className="hover:text-foreground transition-colors" onClick={onClose}>Productivity</Link>
                <Link to="/tools/developer" className="hover:text-foreground transition-colors" onClick={onClose}>Developer Tools</Link>
              </div>
            )}
          </div>
          
          <Link to="/collections" className="hover:text-primary transition-colors" onClick={onClose}>Collections</Link>
        </nav>
      </div>
    </div>
  );
}
