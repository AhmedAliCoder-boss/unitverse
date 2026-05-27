import { useState } from 'react';

function ColorPicker() {
  const [color, setColor] = useState('#3b82f6');

  const handleColorChange = (e) => {
    setColor(e.target.value);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Color Picker
          </h1>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Color
            </label>
            <input
              type="color"
              value={color}
              onChange={handleColorChange}
              className="w-full h-20 rounded-lg cursor-pointer"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Hex Code
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white uppercase"
              />
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
              >
                Copy
              </button>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-lg border-2 border-gray-300 dark:border-gray-600"
                style={{ backgroundColor: color }}
              />
              <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <p><strong>HEX:</strong> {color}</p>
                <p><strong>RGB:</strong> {hexToRgb(color)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})`
    : 'rgb(0, 0, 0)';
}

export default ColorPicker;
