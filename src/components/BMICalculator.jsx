import { useState } from 'react';
import ResultDetails from './ResultDetails';

function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [unit, setUnit] = useState('metric'); // metric or imperial
  const [result, setResult] = useState(null);
  const [category, setCategory] = useState('');

  const formula = unit === 'metric'
    ? 'BMI = weight (kg) / height (m)²'
    : 'BMI = 703 × weight (lbs) / height (in)²';

  const steps = unit === 'metric'
    ? 'Convert height to meters by dividing centimeters by 100, then divide weight by height squared.'
    : 'Multiply weight by 703 and divide by height in inches squared.';

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      setResult(null);
      setCategory('');
      return;
    }

    let bmi;
    if (unit === 'metric') {
      // BMI = weight (kg) / height (m)²
      bmi = w / Math.pow(h / 100, 2);
    } else {
      // BMI = 703 × weight (lbs) / height (in)²
      bmi = 703 * w / Math.pow(h, 2);
    }

    setResult(bmi.toFixed(1));

    if (bmi < 18.5) {
      setCategory('Underweight');
    } else if (bmi >= 18.5 && bmi < 25) {
      setCategory('Normal weight');
    } else if (bmi >= 25 && bmi < 30) {
      setCategory('Overweight');
    } else {
      setCategory('Obese');
    }
  };

  const clear = () => {
    setWeight('');
    setHeight('');
    setResult(null);
    setCategory('');
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-2xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            BMI Calculator
          </h1>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-300 mb-3">
              Unit System
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setUnit('metric'); clear(); }}
                className={`p-3 rounded-lg transition-all font-medium ${
                  unit === 'metric'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-600 text-white hover:bg-gray-500'
                }`}
              >
                Metric (kg/cm)
              </button>
              <button
                onClick={() => { setUnit('imperial'); clear(); }}
                className={`p-3 rounded-lg transition-all font-medium ${
                  unit === 'imperial'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-600 text-white hover:bg-gray-500'
                }`}
              >
                Imperial (lbs/in)
              </button>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Weight ({unit === 'metric' ? 'kg' : 'lbs'})
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={`Enter weight in ${unit === 'metric' ? 'kilograms' : 'pounds'}`}
                className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-700 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Height ({unit === 'metric' ? 'cm' : 'inches'})
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder={`Enter height in ${unit === 'metric' ? 'centimeters' : 'inches'}`}
                className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-700 text-white"
              />
            </div>
          </div>

          <div className="flex gap-3 mb-6">
            <button
              onClick={calculateBMI}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-md"
            >
              Calculate BMI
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
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Your BMI
              </label>
              <div className="text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {result}
              </div>
              <div className="text-center">
                <span className={`px-4 py-2 rounded-full text-white font-medium ${
                  category === 'Underweight' ? 'bg-blue-500' :
                  category === 'Normal weight' ? 'bg-green-500' :
                  category === 'Overweight' ? 'bg-yellow-500' :
                  'bg-red-500'
                }`}>
                  {category}
                </span>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}

          <div className="mt-6 p-4 bg-gray-700 rounded-lg text-sm text-gray-300">
            <h3 className="font-semibold mb-2">BMI Categories:</h3>
            <ul className="space-y-1">
              <li className="flex justify-between">
                <span>Underweight:</span>
                <span className="text-blue-500">&lt; 18.5</span>
              </li>
              <li className="flex justify-between">
                <span>Normal weight:</span>
                <span className="text-green-500">18.5 - 24.9</span>
              </li>
              <li className="flex justify-between">
                <span>Overweight:</span>
                <span className="text-yellow-500">25 - 29.9</span>
              </li>
              <li className="flex justify-between">
                <span>Obese:</span>
                <span className="text-red-500">≥ 30</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BMICalculator;
