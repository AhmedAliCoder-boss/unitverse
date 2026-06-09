import { useState } from 'react';
import ResultDetails from './ResultDetails';

function TemperatureConverter() {
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('celsius');
  const [result, setResult] = useState(null);

  const formula = 'Convert between °C, °F, and K using temperature conversion formulas.';
  const steps = 'Convert the input to Celsius first, then apply the formulas for the other units.';

  const convert = () => {
    const v = parseFloat(value);
    if (isNaN(v)) return;

    let celsius;
    switch (fromUnit) {
      case 'celsius':
        celsius = v;
        break;
      case 'fahrenheit':
        celsius = (v - 32) * 5/9;
        break;
      case 'kelvin':
        celsius = v - 273.15;
        break;
    }

    setResult({
      celsius: celsius.toFixed(2),
      fahrenheit: (celsius * 9/5 + 32).toFixed(2),
      kelvin: (celsius + 273.15).toFixed(2)
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Temperature Converter
          </h1>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Value
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter temperature value (e.g., 25)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              From
            </label>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            >
              <option value="celsius">Celsius (°C)</option>
              <option value="fahrenheit">Fahrenheit (°F)</option>
              <option value="kelvin">Kelvin (K)</option>
            </select>
          </div>
          
          <button
            onClick={convert}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
          >
            Convert
          </button>
          
          {result && (
            <div className="mt-6 p-4 bg-gray-700 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-3">
                Results
              </h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p><strong>{result.celsius}</strong> °C</p>
                <p><strong>{result.fahrenheit}</strong> °F</p>
                <p><strong>{result.kelvin}</strong> K</p>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TemperatureConverter;
