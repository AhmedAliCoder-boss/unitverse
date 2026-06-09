import { useState } from 'react';
import ResultDetails from './ResultDetails';

function AverageCalculator() {
  const [numbers, setNumbers] = useState('');
  const [result, setResult] = useState(null);

  const formula = 'Average = (sum of values) / count of values';
  const steps = 'Add all the numbers together and divide by how many values you entered.';

  const calculate = () => {
    const numArray = numbers
      .split(',')
      .map(n => parseFloat(n.trim()))
      .filter(n => !isNaN(n));

    if (numArray.length === 0) {
      setResult(null);
      return;
    }

    const sum = numArray.reduce((a, b) => a + b, 0);
    const average = sum / numArray.length;
    const min = Math.min(...numArray);
    const max = Math.max(...numArray);

    setResult({
      sum: sum.toFixed(2),
      average: average.toFixed(2),
      count: numArray.length,
      min: min.toFixed(2),
      max: max.toFixed(2)
    });
  };

  const clear = () => {
    setNumbers('');
    setResult(null);
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-2xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Average Calculator
          </h1>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Enter Numbers (comma separated)
            </label>
            <textarea
              value={numbers}
              onChange={(e) => setNumbers(e.target.value)}
              placeholder="e.g., 10, 20, 30, 40, 50"
              rows={4}
              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-700 text-white resize-none"
            />
          </div>

          <div className="flex gap-3 mb-6">
            <button
              onClick={calculate}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-md"
            >
              Calculate
            </button>
            <button
              onClick={clear}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-700 transition-all font-medium shadow-md"
            >
              Clear
            </button>
          </div>

          {result && (
            <div className="mt-6 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl border-2 border-blue-800">
              <label className="block text-sm font-semibold text-gray-300 mb-4">
                Results
              </label>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Count:</span>
                  <span className="font-semibold text-white">{result.count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Sum:</span>
                  <span className="font-semibold text-white">{result.sum}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Average:</span>
                  <span className="font-semibold text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{result.average}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Min:</span>
                  <span className="font-semibold text-white">{result.min}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Max:</span>
                  <span className="font-semibold text-white">{result.max}</span>
                </div>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AverageCalculator;
