import { useState } from 'react';

function GPACalculator() {
  const [courses, setCourses] = useState([
    { name: '', credits: '', grade: '' }
  ]);
  const [result, setResult] = useState(null);

  const gradePoints = {
    'A': 4.0,
    'A-': 3.7,
    'B+': 3.3,
    'B': 3.0,
    'B-': 2.7,
    'C+': 2.3,
    'C': 2.0,
    'C-': 1.7,
    'D+': 1.3,
    'D': 1.0,
    'F': 0.0
  };

  const addCourse = () => {
    setCourses([...courses, { name: '', credits: '', grade: '' }]);
  };

  const removeCourse = (index) => {
    const newCourses = courses.filter((_, i) => i !== index);
    setCourses(newCourses);
  };

  const updateCourse = (index, field, value) => {
    const newCourses = [...courses];
    newCourses[index][field] = value;
    setCourses(newCourses);
  };

  const calculate = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    courses.forEach(course => {
      const credits = parseFloat(course.credits);
      const grade = course.grade.toUpperCase();
      const points = gradePoints[grade];

      if (!isNaN(credits) && points !== undefined) {
        totalPoints += points * credits;
        totalCredits += credits;
      }
    });

    if (totalCredits === 0) {
      setResult(null);
      return;
    }

    const gpa = totalPoints / totalCredits;

    setResult({
      gpa: gpa.toFixed(2),
      totalCredits,
      totalCourses: courses.filter(c => c.credits && c.grade).length
    });
  };

  const clear = () => {
    setCourses([{ name: '', credits: '', grade: '' }]);
    setResult(null);
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            GPA Calculator
          </h1>

          <div className="space-y-4 mb-6">
            {courses.map((course, index) => (
              <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input
                    type="text"
                    value={course.name}
                    onChange={(e) => updateCourse(index, 'name', e.target.value)}
                    placeholder="Course name"
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  />
                  <input
                    type="number"
                    value={course.credits}
                    onChange={(e) => updateCourse(index, 'credits', e.target.value)}
                    placeholder="Credits"
                    min="0"
                    step="0.5"
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  />
                  <select
                    value={course.grade}
                    onChange={(e) => updateCourse(index, 'grade', e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  >
                    <option value="">Select Grade</option>
                    {Object.keys(gradePoints).map(grade => (
                      <option key={grade} value={grade}>{grade} ({gradePoints[grade]})</option>
                    ))}
                  </select>
                  <button
                    onClick={() => removeCourse(index)}
                    className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={addCourse}
            className="w-full mb-6 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-medium"
          >
            + Add Course
          </button>

          <div className="flex gap-3 mb-6">
            <button
              onClick={calculate}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-md"
            >
              Calculate GPA
            </button>
            <button
              onClick={clear}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-700 transition-all font-medium shadow-md"
            >
              Clear
            </button>
          </div>

          {result && (
            <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl border-2 border-blue-200 dark:border-blue-800">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                Your GPA
              </label>
              <div className="text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {result.gpa}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {result.totalCourses} courses • {result.totalCredits} credits
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GPACalculator;
