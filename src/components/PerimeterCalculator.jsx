import { useState } from 'react';
import ResultDetails from './ResultDetails';

function PerimeterCalculator() {
  const [shape, setShape] = useState('rectangle');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [side, setSide] = useState('');
  const [radius, setRadius] = useState('');
  const [result, setResult] = useState(null);

  const formula = 'Perimeter = 2 × (length + width) for rectangle, 4 × side for square, or 2 × π × radius for circle';
  const steps = 'Select the shape and apply the matching perimeter formula using the provided measurements.';

  const calculate = () => {
    let perimeter = 0;
    
    switch (shape) {
      case 'rectangle':
        perimeter = 2 * (parseFloat(length) + parseFloat(width));
        break;
      case 'square':
        perimeter = 4 * parseFloat(side);
        break;
      case 'circle':
        perimeter = 2 * Math.PI * parseFloat(radius);
        break;
    }
    
    setResult(perimeter.toFixed(2));
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Perimeter Calculator
          </h1>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Shape
            </label>
            <select
              value={shape}
              onChange={(e) => setShape(e.target.value)}
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
            >
              <option value="rectangle">Rectangle</option>
              <option value="square">Square</option>
              <option value="circle">Circle</option>
            </select>
          </div>
          
          {shape === 'rectangle' && (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Length
                </label>
                <input
                  type="number"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  placeholder="Enter length"
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Width
                </label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  placeholder="Enter width"
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
            </>
          )}
          
          {shape === 'square' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Side
              </label>
              <input
                type="number"
                value={side}
                onChange={(e) => setSide(e.target.value)}
                placeholder="Enter side length"
                className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
              />
            </div>
          )}
          
          {shape === 'circle' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Radius
              </label>
              <input
                type="number"
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                placeholder="Enter radius"
                className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
              />
            </div>
          )}
          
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
              <p className="text-sm text-gray-300">
                Perimeter: <strong>{result}</strong> units
              </p>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PerimeterCalculator;
