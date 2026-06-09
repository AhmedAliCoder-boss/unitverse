import { useState } from 'react';
import CurrencySelector from './CurrencySelector';
import ResultDetails from './ResultDetails';
import { formatCurrencyValue, getCurrencySymbol } from '../utils/currencyUtils';

function TipCalculator() {
  const [bill, setBill] = useState('');
  const [tip, setTip] = useState('15');
  const [split, setSplit] = useState('1');
  const [currency, setCurrency] = useState('USD');
  const [result, setResult] = useState(null);

  const formula = 'Tip Amount = Bill × Tip% / 100; Total = Bill + Tip Amount; Per Person = Total / Split';
  const steps = 'Multiply bill by tip percentage and divide by 100. Add tip to bill for total, then divide by number of people.';

  const calculate = () => {
    const b = parseFloat(bill);
    const t = parseFloat(tip);
    const s = parseInt(split);
    
    if (isNaN(b) || isNaN(t) || isNaN(s) || b === 0 || s === 0) return;
    
    const tipAmount = (b * t) / 100;
    const total = b + tipAmount;
    const perPerson = total / s;
    
    setResult({
      tipAmount: tipAmount.toFixed(2),
      total: total.toFixed(2),
      perPerson: perPerson.toFixed(2)
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Tip Calculator
          </h1>
          
          <CurrencySelector label="Currency" value={currency} onChange={setCurrency} />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Bill Amount ({getCurrencySymbol(currency)})
            </label>
            <input
              type="number"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
              placeholder="Enter bill amount (e.g., 50.00)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tip Percentage (%)
            </label>
            <input
              type="number"
              value={tip}
              onChange={(e) => setTip(e.target.value)}
              placeholder="Enter tip percentage (e.g., 15)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Split Between
            </label>
            <input
              type="number"
              value={split}
              onChange={(e) => setSplit(e.target.value)}
              placeholder="Number of people (e.g., 2)"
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
                <p>Tip Amount: <strong>{formatCurrencyValue(result.tipAmount, currency)}</strong></p>
                <p>Total: <strong>{formatCurrencyValue(result.total, currency)}</strong></p>
                <p>Per Person: <strong>{formatCurrencyValue(result.perPerson, currency)}</strong></p>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TipCalculator;
