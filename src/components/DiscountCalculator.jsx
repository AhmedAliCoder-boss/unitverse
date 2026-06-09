import { useState } from 'react';
import CurrencySelector from './CurrencySelector';
import ResultDetails from './ResultDetails';
import { formatCurrencyValue, getCurrencySymbol } from '../utils/currencyUtils';

function DiscountCalculator() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [result, setResult] = useState(null);

  const formula = 'Discount Amount = Original Price × Discount % / 100; Final Price = Original Price - Discount Amount';
  const steps = 'Multiply the original price by the discount percentage, divide by 100, and subtract that value from the original price.';

  const calculate = () => {
    const p = parseFloat(price);
    const d = parseFloat(discount);
    
    if (isNaN(p) || isNaN(d)) return;
    
    const discountAmount = (p * d) / 100;
    const finalPrice = p - discountAmount;
    
    setResult({
      discountAmount: discountAmount.toFixed(2),
      finalPrice: finalPrice.toFixed(2)
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Discount Calculator
          </h1>
          
          <CurrencySelector label="Currency" value={currency} onChange={setCurrency} />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Original Price ({getCurrencySymbol(currency)})
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter original price (e.g., 100)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Discount (%)
            </label>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              placeholder="Enter discount percentage (e.g., 20)"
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
                <p>Discount Amount: <strong>{formatCurrencyValue(result.discountAmount, currency)}</strong></p>
                <p>Final Price: <strong>{formatCurrencyValue(result.finalPrice, currency)}</strong></p>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DiscountCalculator;
