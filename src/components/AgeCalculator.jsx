import { useState } from 'react';

function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [targetAge, setTargetAge] = useState('');
  const [result, setResult] = useState(null);

  const getZodiacSign = (month, day) => {
    const zodiacSigns = [
      { sign: 'Capricorn', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19 },
      { sign: 'Aquarius', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18 },
      { sign: 'Pisces', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 },
      { sign: 'Aries', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19 },
      { sign: 'Taurus', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20 },
      { sign: 'Gemini', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20 },
      { sign: 'Cancer', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22 },
      { sign: 'Leo', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22 },
      { sign: 'Virgo', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22 },
      { sign: 'Libra', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22 },
      { sign: 'Scorpio', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21 },
      { sign: 'Sagittarius', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21 },
    ];

    for (const zodiac of zodiacSigns) {
      if ((month === zodiac.startMonth && day >= zodiac.startDay) ||
          (month === zodiac.endMonth && day <= zodiac.endDay)) {
        return zodiac.sign;
      }
    }
    return 'Capricorn';
  };

  const getChineseZodiac = (year) => {
    const zodiacAnimals = ['Monkey', 'Rooster', 'Dog', 'Pig', 'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat'];
    return zodiacAnimals[year % 12];
  };

  const getDayOfWeek = (date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
  };

  const getNextBirthday = (birthDate, today) => {
    const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    const diffTime = nextBirthday - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return { date: nextBirthday, days: diffDays };
  };

  const calculateAge = () => {
    if (!birthDate) return;
    
    const birth = new Date(birthDate);
    const today = endDate ? new Date(endDate) : new Date();
    
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();
    
    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    const totalDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalSeconds = totalMinutes * 60;
    const totalMilliseconds = totalSeconds * 1000;

    const zodiacSign = getZodiacSign(birth.getMonth() + 1, birth.getDate());
    const chineseZodiac = getChineseZodiac(birth.getFullYear());
    const dayOfWeek = getDayOfWeek(birth);
    const nextBirthday = getNextBirthday(birth, today);

    const milestones = [
      { name: '18th Birthday (Adult)', age: 18, date: new Date(birth.getFullYear() + 18, birth.getMonth(), birth.getDate()) },
      { name: '21st Birthday', age: 21, date: new Date(birth.getFullYear() + 21, birth.getMonth(), birth.getDate()) },
      { name: '30th Birthday', age: 30, date: new Date(birth.getFullYear() + 30, birth.getMonth(), birth.getDate()) },
      { name: '50th Birthday', age: 50, date: new Date(birth.getFullYear() + 50, birth.getMonth(), birth.getDate()) },
      { name: '65th Birthday (Retirement Age)', age: 65, date: new Date(birth.getFullYear() + 65, birth.getMonth(), birth.getDate()) },
      { name: '100th Birthday', age: 100, date: new Date(birth.getFullYear() + 100, birth.getMonth(), birth.getDate()) },
    ];

    let targetAgeResult = null;
    if (targetAge && !isNaN(targetAge)) {
      const targetAgeNum = parseInt(targetAge);
      if (targetAgeNum > years) {
        const targetDate = new Date(birth.getFullYear() + targetAgeNum, birth.getMonth(), birth.getDate());
        const daysToTarget = Math.ceil((targetDate - today) / (1000 * 60 * 60 * 24));
        targetAgeResult = {
          age: targetAgeNum,
          date: targetDate,
          days: daysToTarget
        };
      }
    }
    
    setResult({
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalHours,
      totalMinutes,
      totalSeconds,
      totalMilliseconds,
      zodiacSign,
      chineseZodiac,
      dayOfWeek,
      nextBirthday,
      milestones,
      targetAgeResult,
      calculationDate: today
    });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Age Calculator
          </h1>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Date of Birth
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              End Date (optional) - Calculate age as of this date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Target Age (optional) - Find when you'll reach this age
            </label>
            <input
              type="number"
              value={targetAge}
              onChange={(e) => setTargetAge(e.target.value)}
              placeholder="e.g., 25"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          
          <button
            onClick={calculateAge}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
          >
            Calculate Age
          </button>
          
          {result && (
            <div className="mt-6 space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                  Your Age
                </h3>
                <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    Calculated as of: <strong>{result.calculationDate.toLocaleDateString()}</strong>
                  </p>
                  <p><strong>{result.years}</strong> years, <strong>{result.months}</strong> months, <strong>{result.days}</strong> days</p>
                  <p>Or <strong>{result.totalDays.toLocaleString()}</strong> days</p>
                  <p>Or <strong>{result.totalWeeks.toLocaleString()}</strong> weeks</p>
                  <p>Or <strong>{result.totalHours.toLocaleString()}</strong> hours</p>
                  <p>Or <strong>{result.totalMinutes.toLocaleString()}</strong> minutes</p>
                  <p>Or <strong>{result.totalSeconds.toLocaleString()}</strong> seconds</p>
                  <p>Or <strong>{result.totalMilliseconds.toLocaleString()}</strong> milliseconds</p>
                </div>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                  Birthday Information
                </h3>
                <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <p>Born on a <strong>{result.dayOfWeek}</strong></p>
                  <p>Zodiac Sign: <strong>{result.zodiacSign}</strong></p>
                  <p>Chinese Zodiac: <strong>{result.chineseZodiac}</strong></p>
                  <p>Next Birthday: <strong>{result.nextBirthday.date.toLocaleDateString()}</strong></p>
                  <p>Days until next birthday: <strong>{result.nextBirthday.days}</strong></p>
                </div>
              </div>

              {result.targetAgeResult && (
                <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                    Target Age: {result.targetAgeResult.age}
                  </h3>
                  <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <p>You will turn <strong>{result.targetAgeResult.age}</strong> on: <strong>{result.targetAgeResult.date.toLocaleDateString()}</strong></p>
                    <p>Days until then: <strong>{result.targetAgeResult.days.toLocaleString()}</strong></p>
                  </div>
                </div>
              )}

              <div className="p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                  Life Milestones
                </h3>
                <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  {result.milestones.map((milestone) => {
                    const isPast = milestone.date < new Date();
                    return (
                      <p key={milestone.age}>
                        <strong>{milestone.name}</strong>: {milestone.date.toLocaleDateString()} 
                        {isPast && <span className="text-green-600 dark:text-green-400 ml-2">✓ Reached</span>}
                        {!isPast && <span className="text-gray-500 ml-2">({Math.ceil((milestone.date - new Date()) / (1000 * 60 * 60 * 24))} days away)</span>}
                      </p>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AgeCalculator;
