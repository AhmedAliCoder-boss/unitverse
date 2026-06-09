import { useState } from 'react';
import ResultDetails from './ResultDetails';

function AreaCalculator() {
  const [shape, setShape] = useState('rectangle');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [radius, setRadius] = useState('');
  const [side, setSide] = useState('');
  const [base, setBase] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState(null);

  const formula = 'Area = length × width (rectangle) or π × radius² (circle) or side² (square) or 0.5 × base × height (triangle)';
  const steps = 'Choose the formula for the selected shape, then plug in the measured values to calculate the area.';

  const calculate = () => {
    let area = 0;
    
    switch (shape) {
      case 'rectangle':
        area = parseFloat(length) * parseFloat(width);
        break;
      case 'circle':
        area = Math.PI * Math.pow(parseFloat(radius), 2);
        break;
      case 'square':
        area = Math.pow(parseFloat(side), 2);
        break;
      case 'triangle':
        area = 0.5 * parseFloat(base) * parseFloat(height);
        break;
    }
    
    setResult(area.toFixed(2));
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Area Calculator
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
              <option value="circle">Circle</option>
              <option value="square">Square</option>
              <option value="triangle">Triangle</option>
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
          
          {shape === 'triangle' && (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Base
                </label>
                <input
                  type="number"
                  value={base}
                  onChange={(e) => setBase(e.target.value)}
                  placeholder="Enter base"
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Height
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Enter height"
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
            </>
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
                Area: <strong>{result}</strong> square units
              </p>
              <ResultDetails formula={formula} steps={steps} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AreaCalculator;
