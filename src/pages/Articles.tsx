import { Link } from 'react-router-dom';

const ARTICLES = [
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
  },
  {
    id: '4',
    title: 'Building Scalable React Applications',
    excerpt: 'Best practices and architectural patterns for large-scale React codebases.',
    category: 'Development',
    author: 'David Kim',
    date: 'Oct 05, 2023',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800&h=500'
  },
  {
    id: '5',
    title: 'The Rise of No-Code Tools in Enterprise',
    excerpt: 'How large organizations are adopting no-code platforms to accelerate internal development.',
    category: 'Technology',
    author: 'Sarah Jenkins',
    date: 'Oct 01, 2023',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=500'
  },
  {
    id: '6',
    title: 'Navigating the Freelance Economy',
    excerpt: 'Essential strategies for finding clients, setting rates, and managing your independent business.',
    category: 'Career',
    author: 'Alex Rivera',
    date: 'Sep 28, 2023',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800&h=500'
  }
];

export default function Articles() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Articles & Insights
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          Deep dives, editorial pieces, and expert perspectives on technology, finance, design, and more.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ARTICLES.map((story) => (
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
    </div>
  );
}
