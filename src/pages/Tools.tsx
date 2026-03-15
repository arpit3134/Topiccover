import { Link } from 'react-router-dom';
import { Percent, Activity, Calculator, Code, Sparkles, Layout, Database } from 'lucide-react';

const TOOL_CATEGORIES = [
  {
    id: 'ai',
    name: 'AI Tools',
    description: 'Generative AI, Prompts, and Automation',
    icon: <Sparkles className="h-6 w-6" />,
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    link: '/tools/ai'
  },
  {
    id: 'calculators',
    name: 'Calculators',
    description: 'Finance, Health, Math, and Utility',
    icon: <Calculator className="h-6 w-6" />,
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    link: '/calculators'
  },
  {
    id: 'productivity',
    name: 'Productivity',
    description: 'Time management, Notes, and Organization',
    icon: <Activity className="h-6 w-6" />,
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    link: '/tools/productivity'
  },
  {
    id: 'developer',
    name: 'Developer Tools',
    description: 'JSON, Base64, Regex, Converters',
    icon: <Code className="h-6 w-6" />,
    color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    link: '/calculators/developer'
  },
  {
    id: 'design',
    name: 'Design Tools',
    description: 'Colors, Fonts, Assets, and Inspiration',
    icon: <Layout className="h-6 w-6" />,
    color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
    link: '/tools/design'
  },
  {
    id: 'data',
    name: 'Data & Analytics',
    description: 'Visualization, Scraping, and SEO',
    icon: <Database className="h-6 w-6" />,
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    link: '/tools/data'
  }
];

export default function Tools() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Tools & Resources
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          A curated directory of the best tools, calculators, and resources to boost your productivity and workflow.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOOL_CATEGORIES.map((category) => (
          <Link 
            key={category.id} 
            to={category.link}
            className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50 flex flex-col gap-4"
          >
            <div className={`p-3 rounded-xl w-fit ${category.color}`}>
              {category.icon}
            </div>
            <div>
              <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors mb-1">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category.description}
              </p>
            </div>
            <div className="mt-auto pt-4 flex items-center text-sm font-medium text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
              Browse category →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
