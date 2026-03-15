import { Link } from 'react-router-dom';

const FEATURED_STORIES = [
  {
    id: '1',
    title: 'The Future of AI in Everyday Productivity',
    excerpt: 'How artificial intelligence is reshaping the way we work, think, and create on a daily basis.',
    category: 'Technology',
    author: 'Sarah Jenkins',
    date: 'Oct 12, 2023',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800&h=500'
  },
  {
    id: '2',
    title: 'Understanding Compound Interest for Long-term Wealth',
    excerpt: 'A comprehensive guide to leveraging compound interest to build sustainable financial independence.',
    category: 'Finance',
    author: 'Michael Chen',
    date: 'Oct 10, 2023',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800&h=500'
  },
  {
    id: '3',
    title: 'The Psychology of Minimalist Design',
    excerpt: 'Why less is more when it comes to digital interfaces and user experience.',
    category: 'Design',
    author: 'Elena Rodriguez',
    date: 'Oct 08, 2023',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1507238692062-5a042e9e18c4?auto=format&fit=crop&q=80&w=800&h=500'
  }
];

export function FeaturedStories() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-2">Featured Stories</h2>
            <p className="text-muted-foreground">Handpicked editorial insights and deep dives.</p>
          </div>
          <Link to="/articles" className="hidden md:flex items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4">
            View all articles
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_STORIES.map((story) => (
            <Link key={story.id} to={`/articles/${story.id}`} className="group flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-foreground">
                  {story.category}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-xl font-bold leading-tight text-foreground group-hover:text-primary transition-colors">
                  {story.title}
                </h3>
                <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
                  {story.excerpt}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                  <span className="font-medium text-foreground">{story.author}</span>
                  <span>•</span>
                  <span>{story.date}</span>
                  <span>•</span>
                  <span>{story.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link to="/articles" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full">
            View all articles
          </Link>
        </div>
      </div>
    </section>
  );
}
