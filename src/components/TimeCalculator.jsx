import { useState } from 'react';
import ResultDetails from './ResultDetails';

function TimeCalculator() {
  const [activeTab, setActiveTab] = useState('basic');
  
  // Basic Time Calculator
  const [hours1, setHours1] = useState('');
  const [minutes1, setMinutes1] = useState('');
  const [seconds1, setSeconds1] = useState('');
  const [hours2, setHours2] = useState('');
  const [minutes2, setMinutes2] = useState('');
  const [seconds2, setSeconds2] = useState('');
  const [operation, setOperation] = useState('add');
  const [basicResult, setBasicResult] = useState(null);

  const basicFormula = 'Add/Subtract times by converting HH:MM:SS values to total seconds and then converting the result back.';
  const basicSteps = 'Convert each time into seconds, add or subtract them, then split the total seconds into hours, minutes, and seconds.';
  const sumFormula = 'Sum time entries by converting each HH:MM:SS value into seconds, adding them, then converting back to HH:MM:SS.';
  const sumSteps = 'Convert each time entry to seconds, sum all seconds, and then convert the final total into hours, minutes, and seconds.';
  const differenceFormula = 'Time Difference = |Date2 - Date1|; convert milliseconds into days, hours, minutes, and seconds.';
  const differenceSteps = 'Subtract the two date-times, take the absolute difference, and convert milliseconds into larger time units.';
  const convertFormula = 'Time conversion uses milliseconds as the base: convert from the original unit to milliseconds, then to the target unit.';
  const convertSteps = 'Convert the input into milliseconds, then divide by the target unit multiplier to get the equivalent value.';
  const timezoneFormula = 'Time zone conversion reformats a date-time value using the selected target time zone.';
  const timezoneSteps = 'Parse the input date-time and use Intl.DateTimeFormat with the target zone to display the converted time.';
  const workFormula = 'Work Hours = End Time - Start Time - Break Time.';
  const workSteps = 'Compute the difference between start and end times, adjust for overnight shifts, subtract break duration, and express the result in hours and minutes.';

  // Time Difference Calculator
  const [dateTime1, setDateTime1] = useState('');
  const [dateTime2, setDateTime2] = useState('');
  const [diffResult, setDiffResult] = useState(null);

  // Time Unit Converter
  const [unitFrom, setUnitFrom] = useState('hours');
  const [unitTo, setUnitTo] = useState('minutes');
  const [unitValue, setUnitValue] = useState('');
  const [convertResult, setConvertResult] = useState(null);

  // Time Zone Converter
  const [baseDateTime, setBaseDateTime] = useState('');
  const [fromTimeZone, setFromTimeZone] = useState('UTC');
  const [toTimeZone, setToTimeZone] = useState('America/New_York');
  const [timezoneResult, setTimezoneResult] = useState(null);

  // Work Hours Calculator
  const [workStartTime, setWorkStartTime] = useState('');
  const [workEndTime, setWorkEndTime] = useState('');
  const [breakMinutes, setBreakMinutes] = useState('0');
  const [workResult, setWorkResult] = useState(null);

  // Time Sum Calculator
  const [timeEntries, setTimeEntries] = useState([{ hours: '', minutes: '', seconds: '' }]);
  const [sumResult, setSumResult] = useState(null);

  const timeZones = [
    'UTC',
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Dubai',
    'Australia/Sydney',
  ];

  const calculateBasic = () => {
    const time1 = (parseInt(hours1) || 0) * 3600 + (parseInt(minutes1) || 0) * 60 + (parseInt(seconds1) || 0);
    const time2 = (parseInt(hours2) || 0) * 3600 + (parseInt(minutes2) || 0) * 60 + (parseInt(seconds2) || 0);
    
    let totalSeconds;
    if (operation === 'add') {
      totalSeconds = time1 + time2;
    } else {
      totalSeconds = time1 - time2;
    }
    
    const h = Math.floor(Math.abs(totalSeconds) / 3600);
    const m = Math.floor((Math.abs(totalSeconds) % 3600) / 60);
    const s = Math.abs(totalSeconds) % 60;
    
    setBasicResult({
      hours: h,
      minutes: m,
      seconds: s,
      totalSeconds: Math.abs(totalSeconds),
      isNegative: totalSeconds < 0
    });
  };

  const calculateTimeDifference = () => {
    if (!dateTime1 || !dateTime2) return;
    
    const date1 = new Date(dateTime1);
    const date2 = new Date(dateTime2);
    const diffMs = Math.abs(date2 - date1);
    
    const totalSeconds = Math.floor(diffMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = Math.floor(totalDays / 30);
    const totalYears = Math.floor(totalDays / 365);
    
    const years = totalYears;
    const months = Math.floor((totalDays % 365) / 30);
    const days = totalDays % 30;
    
    setDiffResult({
      totalMilliseconds: diffMs,
      totalSeconds,
      totalMinutes,
      totalHours,
      totalDays,
      totalWeeks,
      totalMonths,
      totalYears,
      years,
      months,
      days,
      hours: totalHours % 24,
      minutes: totalMinutes % 60,
      seconds: totalSeconds % 60
    });
  };

  const convertTimeUnit = () => {
    if (!unitValue) return;
    
    const value = parseFloat(unitValue);
    const conversions = {
      milliseconds: 1,
      seconds: 1000,
      minutes: 60000,
      hours: 3600000,
      days: 86400000,
      weeks: 604800000,
    };
    
    const baseMs = value * conversions[unitFrom];
    const result = baseMs / conversions[unitTo];
    
    setConvertResult({
      from: value,
      fromUnit: unitFrom,
      to: result,
      toUnit: unitTo
    });
  };

  const convertTimeZone = () => {
    if (!baseDateTime) return;
    
    const date = new Date(baseDateTime);
    const options = { timeZone: toTimeZone, 
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: false
    };
    
    const formatter = new Intl.DateTimeFormat('en-US', options);
    const convertedDate = formatter.format(date);
    
    setTimezoneResult({
      original: date.toLocaleString(),
      fromZone: fromTimeZone,
      toZone: toTimeZone,
      converted: convertedDate
    });
  };

  const calculateWorkHours = () => {
    if (!workStartTime || !workEndTime) return;
    
    const start = new Date(`2000-01-01T${workStartTime}`);
    const end = new Date(`2000-01-01T${workEndTime}`);
    let diffMs = end - start;
    
    if (diffMs < 0) {
      diffMs += 24 * 60 * 60 * 1000; // Handle overnight work
    }
    
    const breakMs = (parseInt(breakMinutes) || 0) * 60 * 1000;
    const workMs = diffMs - breakMs;
    
    const workHours = workMs / (1000 * 60 * 60);
    const workMinutes = (workMs / (1000 * 60)) % 60;
    
    setWorkResult({
      totalHours: workHours.toFixed(2),
      hours: Math.floor(workHours),
      minutes: Math.round(workMinutes),
      breakTime: parseInt(breakMinutes) || 0
    });
  };

  const calculateTimeSum = () => {
    let totalSeconds = 0;
    
    timeEntries.forEach(entry => {
      const h = (parseInt(entry.hours) || 0) * 3600;
      const m = (parseInt(entry.minutes) || 0) * 60;
      const s = parseInt(entry.seconds) || 0;
      totalSeconds += h + m + s;
    });
    
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    setSumResult({
      hours,
      minutes,
      seconds,
      totalSeconds,
      totalMinutes: Math.floor(totalSeconds / 60),
      totalHoursDecimal: (totalSeconds / 3600).toFixed(2)
    });
  };

  const addTimeEntry = () => {
    setTimeEntries([...timeEntries, { hours: '', minutes: '', seconds: '' }]);
  };

  const removeTimeEntry = (index) => {
    const newEntries = timeEntries.filter((_, i) => i !== index);
    setTimeEntries(newEntries);
  };

  const updateTimeEntry = (index, field, value) => {
    const newEntries = [...timeEntries];
    newEntries[index][field] = value;
    setTimeEntries(newEntries);
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-white mb-6">
            Advanced Time Calculator
          </h1>
          
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-700 pb-4">
            {['basic', 'sum', 'difference', 'converter', 'timezone', 'work'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Basic Time Calculator */}
          {activeTab === 'basic' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Basic Time Calculator</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Time 1 (HH:MM:SS)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="HH"
                    value={hours1}
                    onChange={(e) => setHours1(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  />
                  <input
                    type="number"
                    placeholder="MM"
                    value={minutes1}
                    onChange={(e) => setMinutes1(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  />
                  <input
                    type="number"
                    placeholder="SS"
                    value={seconds1}
                    onChange={(e) => setSeconds1(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Operation
                </label>
                <select
                  value={operation}
                  onChange={(e) => setOperation(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                >
                  <option value="add">Add (+)</option>
                  <option value="subtract">Subtract (-)</option>
                </select>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Time 2 (HH:MM:SS)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="HH"
                    value={hours2}
                    onChange={(e) => setHours2(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  />
                  <input
                    type="number"
                    placeholder="MM"
                    value={minutes2}
                    onChange={(e) => setMinutes2(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  />
                  <input
                    type="number"
                    placeholder="SS"
                    value={seconds2}
                    onChange={(e) => setSeconds2(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  />
                </div>
              </div>
              
              <button
                onClick={calculateBasic}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
              >
                Calculate
              </button>
              
              {basicResult && (
                <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-3">Result</h3>
                  <div className="space-y-2 text-sm text-gray-300">
                    <p>{basicResult.isNegative && '-'}{String(basicResult.hours).padStart(2, '0')}:{String(basicResult.minutes).padStart(2, '0')}:{String(basicResult.seconds).padStart(2, '0')}</p>
                    <p>Total: <strong>{basicResult.totalSeconds.toLocaleString()}</strong> seconds</p>
                  </div>
                  <ResultDetails formula={basicFormula} steps={basicSteps} />
                </div>
              )}
            </div>
          )}

          {/* Time Sum Calculator */}
          {activeTab === 'sum' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Time Sum Calculator</h3>
              <div className="space-y-3 mb-4">
                {timeEntries.map((entry, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <div className="flex-1">
                      <input
                        type="number"
                        placeholder="HH"
                        value={entry.hours}
                        onChange={(e) => updateTimeEntry(index, 'hours', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        type="number"
                        placeholder="MM"
                        value={entry.minutes}
                        onChange={(e) => updateTimeEntry(index, 'minutes', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        type="number"
                        placeholder="SS"
                        value={entry.seconds}
                        onChange={(e) => updateTimeEntry(index, 'seconds', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                      />
                    </div>
                    {timeEntries.length > 1 && (
                      <button
                        onClick={() => removeTimeEntry(index)}
                        className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
              
              <button
                onClick={addTimeEntry}
                className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium mb-4"
              >
                + Add Time Entry
              </button>
              
              <button
                onClick={calculateTimeSum}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
              >
                Calculate Sum
              </button>
              
              {sumResult && (
                <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-3">Total Sum</h3>
                  <div className="space-y-2 text-sm text-gray-300">
                    <p><strong>{String(sumResult.hours).padStart(2, '0')}:{String(sumResult.minutes).padStart(2, '0')}:{String(sumResult.seconds).padStart(2, '0')}</strong> (HH:MM:SS)</p>
                    <p>Total: <strong>{sumResult.totalHoursDecimal}</strong> hours</p>
                    <p>Or <strong>{sumResult.totalMinutes.toLocaleString()}</strong> minutes</p>
                    <p>Or <strong>{sumResult.totalSeconds.toLocaleString()}</strong> seconds</p>
                  </div>
                  <ResultDetails formula={sumFormula} steps={sumSteps} />
                </div>
              )}
            </div>
          )}

          {/* Time Difference Calculator */}
          {activeTab === 'difference' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Time Difference Calculator</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Date & Time 1
                </label>
                <input
                  type="datetime-local"
                  value={dateTime1}
                  onChange={(e) => setDateTime1(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Date & Time 2
                </label>
                <input
                  type="datetime-local"
                  value={dateTime2}
                  onChange={(e) => setDateTime2(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
              
              <button
                onClick={calculateTimeDifference}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
              >
                Calculate Difference
              </button>
              
              {diffResult && (
                <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-3">Time Difference</h3>
                  <div className="space-y-2 text-sm text-gray-300">
                    <p><strong>{diffResult.years}</strong> years, <strong>{diffResult.months}</strong> months, <strong>{diffResult.days}</strong> days</p>
                    <p>Or <strong>{diffResult.totalDays.toLocaleString()}</strong> days</p>
                    <p>Or <strong>{diffResult.totalWeeks.toLocaleString()}</strong> weeks</p>
                    <p>Or <strong>{diffResult.totalHours.toLocaleString()}</strong> hours</p>
                    <p>Or <strong>{diffResult.totalMinutes.toLocaleString()}</strong> minutes</p>
                    <p>Or <strong>{diffResult.totalSeconds.toLocaleString()}</strong> seconds</p>
                    <p>Or <strong>{diffResult.totalMilliseconds.toLocaleString()}</strong> milliseconds</p>
                  </div>
                  <ResultDetails formula={differenceFormula} steps={differenceSteps} />
                </div>
              )}
            </div>
          )}

          {/* Time Unit Converter */}
          {activeTab === 'converter' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Time Unit Converter</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Value
                </label>
                <input
                  type="number"
                  value={unitValue}
                  onChange={(e) => setUnitValue(e.target.value)}
                  placeholder="Enter value"
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    From
                  </label>
                  <select
                    value={unitFrom}
                    onChange={(e) => setUnitFrom(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  >
                    <option value="milliseconds">Milliseconds</option>
                    <option value="seconds">Seconds</option>
                    <option value="minutes">Minutes</option>
                    <option value="hours">Hours</option>
                    <option value="days">Days</option>
                    <option value="weeks">Weeks</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    To
                  </label>
                  <select
                    value={unitTo}
                    onChange={(e) => setUnitTo(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  >
                    <option value="milliseconds">Milliseconds</option>
                    <option value="seconds">Seconds</option>
                    <option value="minutes">Minutes</option>
                    <option value="hours">Hours</option>
                    <option value="days">Days</option>
                    <option value="weeks">Weeks</option>
                  </select>
                </div>
              </div>
              
              <button
                onClick={convertTimeUnit}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
              >
                Convert
              </button>
              
              {convertResult && (
                <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-3">Conversion Result</h3>
                  <div className="text-sm text-gray-300">
                    <p><strong>{convertResult.from}</strong> {convertResult.fromUnit} = <strong>{convertResult.to.toLocaleString()}</strong> {convertResult.toUnit}</p>
                  </div>
                  <ResultDetails formula={convertFormula} steps={convertSteps} />
                </div>
              )}
            </div>
          )}

          {/* Time Zone Converter */}
          {activeTab === 'timezone' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Time Zone Converter</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={baseDateTime}
                  onChange={(e) => setBaseDateTime(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    From Time Zone
                  </label>
                  <select
                    value={fromTimeZone}
                    onChange={(e) => setFromTimeZone(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  >
                    {timeZones.map((tz) => (
                      <option key={tz} value={tz}>{tz}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    To Time Zone
                  </label>
                  <select
                    value={toTimeZone}
                    onChange={(e) => setToTimeZone(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                  >
                    {timeZones.map((tz) => (
                      <option key={tz} value={tz}>{tz}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <button
                onClick={convertTimeZone}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
              >
                Convert Time Zone
              </button>
              
              {timezoneResult && (
                <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-3">Time Zone Conversion</h3>
                  <div className="space-y-2 text-sm text-gray-300">
                    <p>Original ({timezoneResult.fromZone}): <strong>{timezoneResult.original}</strong></p>
                    <p>Converted ({timezoneResult.toZone}): <strong>{timezoneResult.converted}</strong></p>
                  </div>
                  <ResultDetails formula={timezoneFormula} steps={timezoneSteps} />
                </div>
              )}
            </div>
          )}

          {/* Work Hours Calculator */}
          {activeTab === 'work' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Work Hours Calculator</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Start Time
                </label>
                <input
                  type="time"
                  value={workStartTime}
                  onChange={(e) => setWorkStartTime(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  End Time
                </label>
                <input
                  type="time"
                  value={workEndTime}
                  onChange={(e) => setWorkEndTime(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Break Time (minutes)
                </label>
                <input
                  type="number"
                  value={breakMinutes}
                  onChange={(e) => setBreakMinutes(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white"
                />
              </div>
              
              <button
                onClick={calculateWorkHours}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
              >
                Calculate Work Hours
              </button>
              
              {workResult && (
                <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-3">Work Hours</h3>
                  <div className="space-y-2 text-sm text-gray-300">
                    <p>Total: <strong>{workResult.totalHours}</strong> hours</p>
                    <p><strong>{workResult.hours}</strong> hours, <strong>{workResult.minutes}</strong> minutes</p>
                    <p>Break time: <strong>{workResult.breakTime}</strong> minutes</p>
                  </div>
                  <ResultDetails formula={workFormula} steps={workSteps} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TimeCalculator;
