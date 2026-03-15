import { Link } from 'react-router-dom';
import { Calculator, Percent, Activity, Calendar, Code } from 'lucide-react';

const CALCULATOR_CATEGORIES = [
  {
    id: 'finance',
    name: 'Finance',
    description: 'EMI, Loans, SIP, ROI, Taxes',
    icon: <Percent className="h-6 w-6" />,
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    link: '/calculators/finance'
  },
  {
    id: 'health',
    name: 'Health',
    description: 'BMI, BMR, Calories, Age',
    icon: <Activity className="h-6 w-6" />,
    color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
    link: '/calculators/health'
  },
  {
    id: 'math',
    name: 'Math & Utility',
    description: 'Percentages, Ratios, Discounts',
    icon: <Calculator className="h-6 w-6" />,
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    link: '/calculators/math'
  },
  {
    id: 'developer',
    name: 'Developer Tools',
    description: 'JSON, Base64, Regex, Converters',
    icon: <Code className="h-6 w-6" />,
    color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    link: '/calculators/developer'
  }
];

export function CalculatorsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              Powerful Calculators & Tools
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Fully functional, no-API calculators designed to help you make informed decisions. 
              From complex financial planning to everyday utilities.
            </p>
          </div>
          <Link 
            to="/calculators" 
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2 shrink-0"
          >
            Explore all tools
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CALCULATOR_CATEGORIES.map((category) => (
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
    </section>
  );
}
