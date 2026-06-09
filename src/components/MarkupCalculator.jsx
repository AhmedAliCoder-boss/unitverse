import { useState } from 'react';
import CurrencySelector from './CurrencySelector';
import ResultDetails from './ResultDetails';
import { formatCurrencyValue, getCurrencySymbol } from '../utils/currencyUtils';

function MarkupCalculator() {
  const [cost, setCost] = useState('');
  const [markup, setMarkup] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [result, setResult] = useState(null);

  const formula = 'Markup Amount = Cost × Markup% / 100; Selling Price = Cost + Markup Amount';
  const steps = 'Multiply the cost by the markup percentage and divide by 100, then add that markup amount back to the cost.';

  const calculate = () => {
    const c = parseFloat(cost);
    const m = parseFloat(markup);
    
    if (isNaN(c) || isNaN(m)) return;
    
    const markupAmount = (c * m) / 100;
    const sellingPrice = c + markupAmount;
    
    setResult({
      markupAmount: markupAmount.toFixed(2),
      sellingPrice: sellingPrice.toFixed(2)
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Markup Calculator
          </h1>
          
          <CurrencySelector label="Currency" value={currency} onChange={setCurrency} />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Cost ({getCurrencySymbol(currency)})
            </label>
            <input
              type="number"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="Enter cost (e.g., 100)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Markup (%)
            </label>
            <input
              type="number"
              value={markup}
              onChange={(e) => setMarkup(e.target.value)}
              placeholder="Enter markup percentage (e.g., 20)"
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
                <p>Markup Amount: <strong>{formatCurrencyValue(result.markupAmount, currency)}</strong></p>
                <p>Selling Price: <strong>{formatCurrencyValue(result.sellingPrice, currency)}</strong></p>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MarkupCalculator;
