import { useState } from 'react';

function MarkupCalculator() {
  const [cost, setCost] = useState('');
  const [markup, setMarkup] = useState('');
  const [result, setResult] = useState(null);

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
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Markup Calculator
          </h1>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Cost
            </label>
            <input
              type="number"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="Enter cost (e.g., 100)"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Markup (%)
            </label>
            <input
              type="number"
              value={markup}
              onChange={(e) => setMarkup(e.target.value)}
              placeholder="Enter markup percentage (e.g., 20)"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          
          <button
            onClick={calculate}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
          >
            Calculate
          </button>
          
          {result && (
            <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                Results
              </h3>
              <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <p>Markup Amount: <strong>${result.markupAmount}</strong></p>
                <p>Selling Price: <strong>${result.sellingPrice}</strong></p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MarkupCalculator;
