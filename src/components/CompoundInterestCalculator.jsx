import { useState } from 'react';
import CurrencySelector from './CurrencySelector';
import ResultDetails from './ResultDetails';
import { formatCurrencyValue, getCurrencySymbol } from '../utils/currencyUtils';

function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [compound, setCompound] = useState('annually');
  const [currency, setCurrency] = useState('USD');
  const [result, setResult] = useState(null);

  const formula = 'Amount = P × (1 + r / n)^(n × t)';
  const steps = 'Convert the annual rate to decimal, choose the compounding frequency n, then raise the factor to n × t and multiply by the principal.';

  const calculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(time);

    if (isNaN(p) || isNaN(r) || isNaN(t) || p <= 0 || r <= 0 || t <= 0) {
      setResult(null);
      return;
    }

    let n;
    switch (compound) {
      case 'annually': n = 1; break;
      case 'semiannually': n = 2; break;
      case 'quarterly': n = 4; break;
      case 'monthly': n = 12; break;
      case 'daily': n = 365; break;
      default: n = 1;
    }

    const amount = p * Math.pow(1 + r / n, n * t);
    const interest = amount - p;

    setResult({
      amount: amount.toFixed(2),
      interest: interest.toFixed(2)
    });
  };

  const clear = () => {
    setPrincipal('');
    setRate('');
    setTime('');
    setResult(null);
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-2xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Compound Interest Calculator
          </h1>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-300 mb-3">
              Compound Frequency
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {['annually', 'semiannually', 'quarterly', 'monthly', 'daily'].map((freq) => (
                <button
                  key={freq}
                  onClick={() => setCompound(freq)}
                  className={`p-2 rounded-lg transition-all font-medium text-sm capitalize ${
                    compound === freq
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-600 text-white hover:bg-gray-500'
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>

          <CurrencySelector label="Currency" value={currency} onChange={setCurrency} />
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Principal Amount ({getCurrencySymbol(currency)})
              </label>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                placeholder="e.g., 10000"
                className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Annual Interest Rate (%)
              </label>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                placeholder="e.g., 5"
                step="0.1"
                className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Time Period (years)
              </label>
              <input
                type="number"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="e.g., 10"
                className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-700 text-white"
              />
            </div>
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
                  <span className="text-gray-400">Total Amount:</span>
                  <span className="font-semibold text-2xl text-white">{formatCurrencyValue(result.amount, currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Interest Earned:</span>
                  <span className="font-semibold text-green-400">{formatCurrencyValue(result.interest, currency)}</span>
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

export default CompoundInterestCalculator;
