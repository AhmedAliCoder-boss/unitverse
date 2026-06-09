import { useState } from 'react';
import CurrencySelector from './CurrencySelector';
import ResultDetails from './ResultDetails';
import { formatCurrencyValue, getCurrencySymbol } from '../utils/currencyUtils';

function SavingsCalculator() {
  const [monthly, setMonthly] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [result, setResult] = useState(null);

  const formula = 'Future Value = P × ((1 + r)^n - 1) / r';
  const steps = 'Convert annual rate to monthly decimal, multiply the compounding factor, subtract 1, divide by the monthly rate, then multiply by the monthly contribution.';

  const calculate = () => {
    const p = parseFloat(monthly);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;
    
    if (isNaN(p) || isNaN(r) || isNaN(n) || p === 0 || n === 0) return;
    
    const futureValue = p * ((Math.pow(1 + r, n) - 1) / r);
    const totalContributed = p * n;
    const interest = futureValue - totalContributed;
    
    setResult({
      futureValue: futureValue.toFixed(2),
      totalContributed: totalContributed.toFixed(2),
      interest: interest.toFixed(2)
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Savings Calculator
          </h1>
          
          <CurrencySelector label="Currency" value={currency} onChange={setCurrency} />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Monthly Contribution ({getCurrencySymbol(currency)})
            </label>
            <input
              type="number"
              value={monthly}
              onChange={(e) => setMonthly(e.target.value)}
              placeholder="Enter monthly contribution (e.g., 500)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Annual Interest Rate (%)
            </label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Enter annual interest rate (e.g., 5)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Savings Period (years)
            </label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="Enter savings period in years (e.g., 10)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <button
            onClick={calculate}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
          >
            Calculate
          </button>
          
          {result && (
            <div className="mt-6 p-4 bg-gray-700 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-3">
                Results
              </h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p>Future Value: <strong>{formatCurrencyValue(result.futureValue, currency)}</strong></p>
                <p>Total Contributed: <strong>{formatCurrencyValue(result.totalContributed, currency)}</strong></p>
                <p>Total Interest: <strong>{formatCurrencyValue(result.interest, currency)}</strong></p>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SavingsCalculator;
