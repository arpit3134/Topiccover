import { Link } from 'react-router-dom';
import { Percent, Activity, Calculator, Code } from 'lucide-react';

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

export default function Calculators() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Calculators & Tools
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          A comprehensive suite of fully functional, no-API calculators designed to help you make informed decisions.
        </p>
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
  );
}
