import { useState, useMemo } from 'react';
import { Percent, DollarSign, Calendar } from 'lucide-react';

export default function EMICalculator() {
  const [principal, setPrincipal] = useState<number>(100000);
  const [rate, setRate] = useState<number>(10);
  const [tenure, setTenure] = useState<number>(12);

  const { emi, totalInterest, totalAmount } = useMemo(() => {
    if (principal <= 0 || rate <= 0 || tenure <= 0) {
      return { emi: 0, totalInterest: 0, totalAmount: 0 };
    }
    
    const r = rate / 12 / 100;
    const n = tenure;
    const p = principal;
    
    // EMI Formula: P x R x (1+R)^N / [(1+R)^N-1]
    const emiCalc = p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    const totalAmountCalc = emiCalc * n;
    const totalInterestCalc = totalAmountCalc - p;
    
    return {
      emi: Math.round(emiCalc),
      totalInterest: Math.round(totalInterestCalc),
      totalAmount: Math.round(totalAmountCalc)
    };
  }, [principal, rate, tenure]);

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            EMI Calculator
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Calculate your Equated Monthly Installment (EMI) for home loans, car loans, or personal loans.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2 bg-card border rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-semibold mb-6">Loan Details</h2>
            
            <div className="space-y-8">
              {/* Principal Input */}
              <div>
                <div className="flex justify-between mb-2">
                  <label htmlFor="principal" className="text-sm font-medium text-foreground">
                    Loan Amount
                  </label>
                  <span className="text-sm font-semibold text-primary">₹ {principal.toLocaleString()}</span>
                </div>
                <div className="relative flex items-center">
                  <DollarSign className="absolute left-3 h-5 w-5 text-muted-foreground" />
                  <input
                    type="number"
                    id="principal"
                    value={principal}
                    onChange={(e) => setPrincipal(Number(e.target.value))}
                    className="w-full h-12 pl-10 pr-4 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <input
                  type="range"
                  min="10000"
                  max="10000000"
                  step="10000"
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className="w-full mt-4 accent-primary"
                />
              </div>
              
              {/* Interest Rate Input */}
              <div>
                <div className="flex justify-between mb-2">
                  <label htmlFor="rate" className="text-sm font-medium text-foreground">
                    Interest Rate (p.a.)
                  </label>
                  <span className="text-sm font-semibold text-primary">{rate}%</span>
                </div>
                <div className="relative flex items-center">
                  <Percent className="absolute left-3 h-5 w-5 text-muted-foreground" />
                  <input
                    type="number"
                    id="rate"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    step="0.1"
                    className="w-full h-12 pl-10 pr-4 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="0.1"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full mt-4 accent-primary"
                />
              </div>
              
              {/* Tenure Input */}
              <div>
                <div className="flex justify-between mb-2">
                  <label htmlFor="tenure" className="text-sm font-medium text-foreground">
                    Loan Tenure (Months)
                  </label>
                  <span className="text-sm font-semibold text-primary">{tenure} Months</span>
                </div>
                <div className="relative flex items-center">
                  <Calendar className="absolute left-3 h-5 w-5 text-muted-foreground" />
                  <input
                    type="number"
                    id="tenure"
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="w-full h-12 pl-10 pr-4 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <input
                  type="range"
                  min="1"
                  max="360"
                  step="1"
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full mt-4 accent-primary"
                />
              </div>
            </div>
          </div>
          
          {/* Results Section */}
          <div className="lg:col-span-1 bg-primary text-primary-foreground rounded-2xl p-6 md:p-8 shadow-md flex flex-col justify-center">
            <h2 className="text-xl font-semibold mb-8 opacity-90">EMI Summary</h2>
            
            <div className="space-y-8">
              <div>
                <p className="text-sm opacity-80 mb-1">Monthly EMI</p>
                <p className="text-4xl font-bold tracking-tight">₹ {emi.toLocaleString()}</p>
              </div>
              
              <div className="h-px bg-primary-foreground/20 w-full" />
              
              <div>
                <p className="text-sm opacity-80 mb-1">Principal Amount</p>
                <p className="text-xl font-semibold">₹ {principal.toLocaleString()}</p>
              </div>
              
              <div>
                <p className="text-sm opacity-80 mb-1">Total Interest</p>
                <p className="text-xl font-semibold">₹ {totalInterest.toLocaleString()}</p>
              </div>
              
              <div className="h-px bg-primary-foreground/20 w-full" />
              
              <div>
                <p className="text-sm opacity-80 mb-1">Total Amount Payable</p>
                <p className="text-2xl font-bold">₹ {totalAmount.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Information Section */}
        <div className="mt-16 prose prose-slate dark:prose-invert max-w-none">
          <h3 className="font-serif text-2xl font-bold mb-4">How is EMI calculated?</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            EMI stands for Equated Monthly Installment. It includes repayment of the principal amount and payment of the interest on the outstanding amount of your loan. A longer loan tenure helps in reducing the EMI.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            The mathematical formula for calculating EMIs is: <strong>EMI = [P x R x (1+R)^N]/[(1+R)^N-1]</strong>
          </p>
          <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
            <li><strong>P</strong> stands for the Principal amount that is borrowed.</li>
            <li><strong>R</strong> stands for the interest rate on a monthly basis.</li>
            <li><strong>N</strong> stands for the loan tenure in months.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
