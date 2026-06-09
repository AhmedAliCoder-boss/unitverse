import { useState } from 'react';
import ResultDetails from './ResultDetails';

function SpeedCalculator() {
  const [distance, setDistance] = useState('');
  const [time, setTime] = useState('');
  const [result, setResult] = useState(null);

  const formula = 'Speed = Distance / Time; Convert speed using unit conversion factors.';
  const steps = 'Divide distance by time to get km/h, then multiply by constants to convert to mph, m/s, and knots.';

  const calculateSpeed = () => {
    const d = parseFloat(distance);
    const t = parseFloat(time);
    
    if (isNaN(d) || isNaN(t) || t === 0) return;
    
    const speedKmh = d / t;
    const speedMph = speedKmh * 0.621371;
    const speedMs = speedKmh / 3.6;
    const speedKnots = speedKmh * 0.539957;
    
    setResult({
      kmh: speedKmh.toFixed(2),
      mph: speedMph.toFixed(2),
      ms: speedMs.toFixed(2),
      knots: speedKnots.toFixed(2)
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Speed Calculator
          </h1>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Distance (km)
            </label>
            <input
              type="number"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              placeholder="Enter distance in km (e.g., 100)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Time (hours)
            </label>
            <input
              type="number"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Enter time in hours (e.g., 2)"
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            />
          </div>
          
          <button
            onClick={calculateSpeed}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
          >
            Calculate Speed
          </button>
          
          {result && (
            <div className="mt-6 p-4 bg-gray-700 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-3">
                Speed
              </h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p><strong>{result.kmh}</strong> km/h</p>
                <p><strong>{result.mph}</strong> mph</p>
                <p><strong>{result.ms}</strong> m/s</p>
                <p><strong>{result.knots}</strong> knots</p>
              </div>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SpeedCalculator;
