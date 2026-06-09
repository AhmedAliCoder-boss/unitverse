import { useState } from 'react';
import CurrencySelector from './CurrencySelector';
import ResultDetails from './ResultDetails';
import { formatCurrencyValue, getCurrencySymbol } from '../utils/currencyUtils';

function BreakevenCalculator() {
  const [fixedCosts, setFixedCosts] = useState('');
  const [variableCost, setVariableCost] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [result, setResult] = useState(null);

  const formula = 'Breakeven Units = Fixed Costs / (Price per Unit - Variable Cost per Unit)';
  const steps = 'Subtract variable cost from price to calculate contribution margin, then divide fixed costs by that margin to find breakeven units.';

  const calculate = () => {
    const fc = parseFloat(fixedCosts);
    const vc = parseFloat(variableCost);
    const p = parseFloat(price);
    
    if (isNaN(fc) || isNaN(vc) || isNaN(p) || p === vc) return;
    
    const breakevenUnits = fc / (p - vc);
    const breakevenRevenue = breakevenUnits * p;
    
    setResult({
      units: breakevenUnits.toFixed(2),
      revenue: breakevenRevenue.toFixed(2)
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Breakeven Calculator
          </h1>
          
          <CurrencySelector label="Currency" value={currency} onChange={setCurrency} />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Fixed Costs ({getCurrencySymbol(currency)})
            </label>
            <input
              type="number"
              value={fixedCosts}
              onChange={(e) => setFixedCosts(e.target.value)}
              placeholder="Enter fixed costs (e.g., 10000)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Variable Cost per Unit
            </label>
            <input
              type="number"
              value={variableCost}
              onChange={(e) => setVariableCost(e.target.value)}
              placeholder="Enter variable cost per unit (e.g., 5)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Price per Unit
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price per unit (e.g., 10)"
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
                <p>Breakeven Units: <strong>{result.units}</strong></p>
                <p>Breakeven Revenue: <strong>{formatCurrencyValue(result.revenue, currency)}</strong></p>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BreakevenCalculator;
