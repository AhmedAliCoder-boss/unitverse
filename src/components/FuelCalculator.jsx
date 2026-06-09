import { useState } from 'react';
import CurrencySelector from './CurrencySelector';
import ResultDetails from './ResultDetails';
import { formatCurrencyValue, getCurrencySymbol } from '../utils/currencyUtils';

function FuelCalculator() {
  const [distance, setDistance] = useState('');
  const [fuel, setFuel] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [result, setResult] = useState(null);

  const formula = 'Fuel Consumption = Fuel / Distance × 100; Cost per km = Total Cost / Distance; Cost per 100km = Cost per km × 100';
  const steps = 'Divide fuel used by distance and multiply by 100 for consumption. Divide total fuel cost by distance to get cost per km, then multiply by 100 for cost per 100 km.';

  const calculate = () => {
    const d = parseFloat(distance);
    const f = parseFloat(fuel);
    const p = parseFloat(price);
    
    if (isNaN(d) || isNaN(f) || isNaN(p) || d === 0) return;
    
    const consumption = (f / d) * 100;
    const costPerKm = p / d;
    const costPer100Km = costPerKm * 100;
    
    setResult({
      consumption: consumption.toFixed(2),
      costPerKm: costPerKm.toFixed(2),
      costPer100Km: costPer100Km.toFixed(2)
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Fuel Calculator
          </h1>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Distance Traveled (km)
            </label>
            <input
              type="number"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              placeholder="Enter distance traveled in km (e.g., 500)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Fuel Consumed (liters)
            </label>
            <input
              type="number"
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
              placeholder="Enter fuel consumed in liters (e.g., 40)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <CurrencySelector label="Currency" value={currency} onChange={setCurrency} />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Fuel Price (total cost {getCurrencySymbol(currency)})
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter total fuel cost (e.g., 60)"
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
                <p>Fuel Consumption: <strong>{result.consumption}</strong> L/100km</p>
                <p>Cost per km: <strong>{formatCurrencyValue(result.costPerKm, currency)}</strong></p>
                <p>Cost per 100km: <strong>{formatCurrencyValue(result.costPer100Km, currency)}</strong></p>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FuelCalculator;
