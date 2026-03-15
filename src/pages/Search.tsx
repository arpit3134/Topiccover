import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newQuery = formData.get('q') as string;
    if (newQuery.trim()) {
      setSearchParams({ q: newQuery });
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSearch} className="w-full relative group mb-12">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <SearchIcon className="h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            name="q"
            defaultValue={query}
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

        {query ? (
          <div>
            <h2 className="text-2xl font-serif font-bold mb-8">
              Search results for "{query}"
            </h2>
            
            <div className="space-y-8">
              {/* Mock Results */}
              <div className="flex flex-col gap-2 p-6 rounded-2xl border bg-card hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-1">
                  <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 px-2 py-1 rounded-md">Calculator</span>
                  <span>Finance</span>
                </div>
                <Link to="/calculators/finance/emi" className="text-xl font-bold font-serif text-foreground hover:text-primary transition-colors">
                  EMI Calculator
                </Link>
                <p className="text-muted-foreground">
                  Calculate your Equated Monthly Installment for any loan including home, car, and personal loans.
                </p>
              </div>

              <div className="flex flex-col gap-2 p-6 rounded-2xl border bg-card hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-1">
                  <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-1 rounded-md">Article</span>
                  <span>Technology</span>
                </div>
                <Link to="/articles/1" className="text-xl font-bold font-serif text-foreground hover:text-primary transition-colors">
                  The Future of AI in Everyday Productivity
                </Link>
                <p className="text-muted-foreground">
                  How artificial intelligence is reshaping the way we work, think, and create on a daily basis.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            Enter a search term to find articles, tools, and calculators.
          </div>
        )}
      </div>
    </div>
  );
}
