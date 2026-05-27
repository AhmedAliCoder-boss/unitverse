import { useState } from 'react';

function TimeCalculator() {
  const [hours1, setHours1] = useState('');
  const [minutes1, setMinutes1] = useState('');
  const [seconds1, setSeconds1] = useState('');
  const [hours2, setHours2] = useState('');
  const [minutes2, setMinutes2] = useState('');
  const [seconds2, setSeconds2] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const time1 = parseInt(hours1) * 3600 + parseInt(minutes1) * 60 + parseInt(seconds1);
    const time2 = parseInt(hours2) * 3600 + parseInt(minutes2) * 60 + parseInt(seconds2);
    
    let totalSeconds;
    if (operation === 'add') {
      totalSeconds = time1 + time2;
    } else {
      totalSeconds = time1 - time2;
    }
    
    const h = Math.floor(Math.abs(totalSeconds) / 3600);
    const m = Math.floor((Math.abs(totalSeconds) % 3600) / 60);
    const s = Math.abs(totalSeconds) % 60;
    
    setResult({
      hours: h,
      minutes: m,
      seconds: s,
      totalSeconds: Math.abs(totalSeconds),
      isNegative: totalSeconds < 0
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Time Calculator
          </h1>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Time 1 (HH:MM:SS)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="HH"
                value={hours1}
                onChange={(e) => setHours1(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <input
                type="number"
                placeholder="MM"
                value={minutes1}
                onChange={(e) => setMinutes1(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <input
                type="number"
                placeholder="SS"
                value={seconds1}
                onChange={(e) => setSeconds1(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Operation
            </label>
            <select
              value={operation}
              onChange={(e) => setOperation(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="add">Add (+)</option>
              <option value="subtract">Subtract (-)</option>
            </select>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Time 2 (HH:MM:SS)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="HH"
                value={hours2}
                onChange={(e) => setHours2(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <input
                type="number"
                placeholder="MM"
                value={minutes2}
                onChange={(e) => setMinutes2(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <input
                type="number"
                placeholder="SS"
                value={seconds2}
                onChange={(e) => setSeconds2(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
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
                Result
              </h3>
              <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <p>{result.isNegative && '-'}{String(result.hours).padStart(2, '0')}:{String(result.minutes).padStart(2, '0')}:{String(result.seconds).padStart(2, '0')}</p>
                <p>Total: <strong>{result.totalSeconds}</strong> seconds</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TimeCalculator;
