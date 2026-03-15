import { Link } from 'react-router-dom';
import { Percent, Home, Car, CreditCard, PiggyBank, Briefcase, TrendingUp } from 'lucide-react';

const FINANCE_CALCULATORS = [
  {
    id: 'emi',
    name: 'EMI Calculator',
    description: 'Calculate your Equated Monthly Installment for any loan.',
    icon: <Percent className="h-5 w-5" />,
    link: '/calculators/finance/emi'
  },
  {
    id: 'home-loan',
    name: 'Home Loan EMI',
    description: 'Estimate your monthly home loan payments and amortization schedule.',
    icon: <Home className="h-5 w-5" />,
    link: '/calculators/finance/home-loan'
  },
  {
    id: 'car-loan',
    name: 'Car Loan EMI',
    description: 'Calculate your car loan EMI and total interest payable.',
    icon: <Car className="h-5 w-5" />,
    link: '/calculators/finance/car-loan'
  },
  {
    id: 'personal-loan',
    name: 'Personal Loan EMI',
    description: 'Plan your personal loan repayments effectively.',
    icon: <CreditCard className="h-5 w-5" />,
    link: '/calculators/finance/personal-loan'
  },
  {
    id: 'sip',
    name: 'SIP Calculator',
    description: 'Calculate the future value of your Systematic Investment Plan.',
    icon: <TrendingUp className="h-5 w-5" />,
    link: '/calculators/finance/sip'
  },
  {
    id: 'lumpsum',
    name: 'Lumpsum Calculator',
    description: 'Estimate the return on your one-time investment.',
    icon: <PiggyBank className="h-5 w-5" />,
    link: '/calculators/finance/lumpsum'
  },
  {
    id: 'cagr',
    name: 'CAGR Calculator',
    description: 'Calculate the Compound Annual Growth Rate of your investments.',
    icon: <Briefcase className="h-5 w-5" />,
    link: '/calculators/finance/cagr'
  }
];

export default function FinanceCalculators() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Finance Calculators
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          A suite of financial tools to help you plan your loans, investments, and savings.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FINANCE_CALCULATORS.map((calc) => (
          <Link 
            key={calc.id} 
            to={calc.link}
            className="group flex items-start gap-4 p-6 rounded-2xl border bg-card hover:border-primary/50 hover:shadow-md transition-all"
          >
            <div className="p-3 rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 shrink-0">
              {calc.icon}
            </div>
            <div>
              <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors mb-1">
                {calc.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {calc.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
