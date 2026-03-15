import { Link } from 'react-router-dom';

const TOPICS = [
  { id: 'technology', name: 'Technology', count: 124 },
  { id: 'finance', name: 'Finance', count: 86 },
  { id: 'design', name: 'Design', count: 64 },
  { id: 'development', name: 'Development', count: 112 },
  { id: 'productivity', name: 'Productivity', count: 95 },
  { id: 'career', name: 'Career', count: 42 },
  { id: 'ai', name: 'Artificial Intelligence', count: 78 },
  { id: 'business', name: 'Business', count: 56 },
  { id: 'marketing', name: 'Marketing', count: 34 },
];

export default function Topics() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Explore by Topic
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          Discover articles, tools, and resources organized by your interests.
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {TOPICS.map((topic) => (
          <Link 
            key={topic.id} 
            to={`/topics/${topic.id}`}
            className="group flex items-center justify-between p-4 rounded-xl border bg-card hover:border-primary/50 hover:shadow-sm transition-all"
          >
            <span className="font-medium text-foreground group-hover:text-primary transition-colors">
              {topic.name}
            </span>
            <span className="text-xs font-medium bg-muted text-muted-foreground px-2 py-1 rounded-full">
              {topic.count}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
