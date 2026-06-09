import { useState } from 'react';
import ResultDetails from './ResultDetails';

function PercentageChangeCalculator() {
  const [original, setOriginal] = useState('');
  const [newValue, setNewValue] = useState('');
  const [result, setResult] = useState(null);

  const formula = 'Percentage Change % = ((New Value - Original Value) / Original Value) × 100';
  const steps = 'Subtract the original value from the new value, divide by the original value, then multiply by 100.';

  const calculate = () => {
    const o = parseFloat(original);
    const n = parseFloat(newValue);
    
    if (isNaN(o) || isNaN(n) || o === 0) return;
    
    const change = ((n - o) / o) * 100;
    const absoluteChange = n - o;
    
    setResult({
      change: change.toFixed(2),
      absoluteChange: absoluteChange.toFixed(2),
      isIncrease: change > 0
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Percentage Change Calculator
          </h1>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Original Value
            </label>
            <input
              type="number"
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              placeholder="Enter original value (e.g., 100)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              New Value
            </label>
            <input
              type="number"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="Enter new value (e.g., 150)"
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
                Result
              </h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p>
                  {result.isIncrease ? 'Increase' : 'Decrease'}: <strong>{result.change}%</strong>
                </p>
                <p>Absolute Change: <strong>{result.absoluteChange}</strong></p>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PercentageChangeCalculator;
