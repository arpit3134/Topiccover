import { Link } from 'react-router-dom';

const COLLECTIONS = [
  {
    id: '1',
    title: 'The Ultimate Guide to Personal Finance',
    description: 'Everything you need to know to manage your money, invest wisely, and build wealth.',
    articleCount: 12,
    toolCount: 5,
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800&h=500'
  },
  {
    id: '2',
    title: 'Mastering React in 2024',
    description: 'A curated collection of tutorials, best practices, and tools for modern React development.',
    articleCount: 8,
    toolCount: 3,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800&h=500'
  },
  {
    id: '3',
    title: 'Design Systems from Scratch',
    description: 'Learn how to build, maintain, and scale design systems for your organization.',
    articleCount: 6,
    toolCount: 2,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800&h=500'
  }
];

export default function Collections() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Curated Collections
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          Handpicked series of articles and tools designed to help you master specific topics.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COLLECTIONS.map((collection) => (
          <Link key={collection.id} to={`/collections/${collection.id}`} className="group flex flex-col gap-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
              <img 
                src={collection.image} 
                alt={collection.title}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-medium flex items-center gap-2">
                  Explore Collection →
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-xl font-bold leading-tight text-foreground group-hover:text-primary transition-colors">
                {collection.title}
              </h3>
              <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
                {collection.description}
              </p>
              <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground mt-2">
                <span className="bg-muted px-2 py-1 rounded-md">{collection.articleCount} Articles</span>
                <span className="bg-muted px-2 py-1 rounded-md">{collection.toolCount} Tools</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
