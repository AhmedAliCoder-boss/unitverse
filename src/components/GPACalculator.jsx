import { useState } from 'react';

function GPACalculator() {
  const [courses, setCourses] = useState([
    { id: 1, name: '', credits: '', grade: '', semester: 'Semester 1', type: 'Regular' }
  ]);
  const [result, setResult] = useState(null);
  const [targetGPA, setTargetGPA] = useState('');
  const [gradeScale, setGradeScale] = useState('4.0');
  const [showTarget, setShowTarget] = useState(false);

  const gradeScales = {
    '4.0': {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0
    },
    '5.0': {
      'A+': 5.0, 'A': 5.0, 'A-': 4.7,
      'B+': 4.3, 'B': 4.0, 'B-': 3.7,
      'C+': 3.3, 'C': 3.0, 'C-': 2.7,
      'D+': 2.3, 'D': 2.0, 'F': 0.0
    },
    '100': {
      'A+': 95, 'A': 90, 'A-': 87,
      'B+': 83, 'B': 80, 'B-': 77,
      'C+': 73, 'C': 70, 'C-': 67,
      'D+': 63, 'D': 60, 'F': 0
    }
  };

  const courseTypes = {
    'Regular': 1.0,
    'Honors': 1.05,
    'AP': 1.1,
    'IB': 1.1
  };

  const addCourse = () => {
    const lastSemester = courses.length > 0 ? courses[courses.length - 1].semester : 'Semester 1';
    setCourses([...courses, { id: Date.now(), name: '', credits: '', grade: '', semester: lastSemester, type: 'Regular' }]);
  };

  const removeCourse = (id) => {
    const newCourses = courses.filter(course => course.id !== id);
    setCourses(newCourses);
  };

  const updateCourse = (id, field, value) => {
    const newCourses = courses.map(course => 
      course.id === id ? { ...course, [field]: value } : course
    );
    setCourses(newCourses);
  };

  const calculate = () => {
    const currentScale = gradeScales[gradeScale];
    let totalCredits = 0;
    let totalPoints = 0;
    const semesterGPAs = {};

    courses.forEach(course => {
      const credits = parseFloat(course.credits);
      const grade = course.grade.toUpperCase();
      const points = currentScale[grade];
      const typeMultiplier = courseTypes[course.type] || 1.0;

      if (!isNaN(credits) && points !== undefined) {
        const weightedPoints = points * typeMultiplier;
        totalPoints += weightedPoints * credits;
        totalCredits += credits;

        // Calculate semester GPA
        if (!semesterGPAs[course.semester]) {
          semesterGPAs[course.semester] = { credits: 0, points: 0 };
        }
        semesterGPAs[course.semester].credits += credits;
        semesterGPAs[course.semester].points += weightedPoints * credits;
      }
    });

    if (totalCredits === 0) {
      setResult(null);
      return;
    }

    const gpa = totalPoints / totalCredits;

    // Calculate semester GPAs
    const semesterResults = {};
    Object.keys(semesterGPAs).forEach(sem => {
      semesterResults[sem] = (semesterGPAs[sem].points / semesterGPAs[sem].credits).toFixed(2);
    });

    // Calculate target GPA info
    let targetInfo = null;
    if (targetGPA && parseFloat(targetGPA) > 0) {
      const target = parseFloat(targetGPA);
      const currentPoints = totalPoints;
      const currentCredits = totalCredits;
      const neededPoints = target * currentCredits - currentPoints;
      targetInfo = {
        target: target.toFixed(2),
        neededPoints: neededPoints.toFixed(2),
        achievable: neededPoints <= (currentScale['A'] || 4.0) * currentCredits
      };
    }

    setResult({
      gpa: gpa.toFixed(2),
      totalCredits,
      totalCourses: courses.filter(c => c.credits && c.grade).length,
      semesterGPAs: semesterResults,
      targetInfo,
      classification: getGPAClassification(gpa, gradeScale)
    });
  };

  const getGPAClassification = (gpa, scale) => {
    const maxScale = scale === '100' ? 100 : (scale === '5.0' ? 5.0 : 4.0);
    const percentage = (gpa / maxScale) * 100;
    
    if (percentage >= 90) return { label: 'Excellent', color: 'text-green-600' };
    if (percentage >= 80) return { label: 'Very Good', color: 'text-blue-600' };
    if (percentage >= 70) return { label: 'Good', color: 'text-yellow-600' };
    if (percentage >= 60) return { label: 'Satisfactory', color: 'text-orange-600' };
    return { label: 'Needs Improvement', color: 'text-red-600' };
  };

  const clear = () => {
    setCourses([{ id: Date.now(), name: '', credits: '', grade: '', semester: 'Semester 1', type: 'Regular' }]);
    setResult(null);
    setTargetGPA('');
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Advanced GPA Calculator
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
            Calculate your GPA with semester tracking, course weights, and multiple grading scales
          </p>

          {/* Settings Section */}
          <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">⚙️ Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Grade Scale
                </label>
                <select
                  value={gradeScale}
                  onChange={(e) => setGradeScale(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                >
                  <option value="4.0">4.0 Scale (Standard)</option>
                  <option value="5.0">5.0 Scale (Weighted)</option>
                  <option value="100">100-Point Scale</option>
                </select>
              </div>
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showTarget}
                    onChange={(e) => setShowTarget(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Show Target GPA Calculator
                  </span>
                </label>
              </div>
            </div>
            {showTarget && (
              <div className="mt-3">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Target GPA
                </label>
                <input
                  type="number"
                  value={targetGPA}
                  onChange={(e) => setTargetGPA(e.target.value)}
                  placeholder={`Enter target GPA (max ${gradeScale === '100' ? '100' : (gradeScale === '5.0' ? '5.0' : '4.0')})`}
                  step="0.01"
                  min="0"
                  max={gradeScale === '100' ? 100 : (gradeScale === '5.0' ? 5.0 : 4.0)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                />
              </div>
            )}
          </div>

          {/* Courses Section */}
          <div className="space-y-4 mb-6">
            {courses.map((course) => (
              <div key={course.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
                  <input
                    type="text"
                    value={course.name}
                    onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                    placeholder="Course name"
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  />
                  <input
                    type="number"
                    value={course.credits}
                    onChange={(e) => updateCourse(course.id, 'credits', e.target.value)}
                    placeholder="Credits"
                    min="0"
                    step="0.5"
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  />
                  <select
                    value={course.grade}
                    onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  >
                    <option value="">Grade</option>
                    {Object.keys(gradeScales[gradeScale]).map(grade => (
                      <option key={grade} value={grade}>{grade} ({gradeScales[gradeScale][grade]})</option>
                    ))}
                  </select>
                  <select
                    value={course.semester}
                    onChange={(e) => updateCourse(course.id, 'semester', e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  >
                    <option value="Semester 1">Semester 1</option>
                    <option value="Semester 2">Semester 2</option>
                    <option value="Semester 3">Semester 3</option>
                    <option value="Semester 4">Semester 4</option>
                    <option value="Semester 5">Semester 5</option>
                    <option value="Semester 6">Semester 6</option>
                    <option value="Semester 7">Semester 7</option>
                    <option value="Semester 8">Semester 8</option>
                  </select>
                  <select
                    value={course.type}
                    onChange={(e) => updateCourse(course.id, 'type', e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  >
                    <option value="Regular">Regular</option>
                    <option value="Honors">Honors (+5%)</option>
                    <option value="AP">AP (+10%)</option>
                    <option value="IB">IB (+10%)</option>
                  </select>
                  <button
                    onClick={() => removeCourse(course.id)}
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
              Clear All
            </button>
          </div>

          {result && (
            <div className="space-y-4">
              {/* Main GPA Result */}
              <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl border-2 border-blue-200 dark:border-blue-800">
                <div className="text-center">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Your Cumulative GPA
                  </label>
                  <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    {result.gpa}
                  </div>
                  <div className={`text-lg font-semibold ${result.classification.color} mb-2`}>
                    {result.classification.label}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">
                    {result.totalCourses} courses • {result.totalCredits} credits
                  </div>
                </div>
              </div>

              {/* Semester Breakdown */}
              {Object.keys(result.semesterGPAs).length > 1 && (
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">📊 Semester Breakdown</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {Object.entries(result.semesterGPAs).map(([sem, gpa]) => (
                      <div key={sem} className="text-center p-3 bg-white dark:bg-gray-600 rounded-lg">
                        <div className="text-sm text-gray-600 dark:text-gray-400">{sem}</div>
                        <div className="text-2xl font-bold text-blue-600">{gpa}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Target GPA Info */}
              {result.targetInfo && (
                <div className={`p-4 rounded-lg border-2 ${result.targetInfo.achievable ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'}`}>
                  <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    🎯 Target GPA: {result.targetInfo.target}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {result.targetInfo.achievable 
                      ? `✅ Your target is achievable! You're on track.`
                      : `⚠️ You need ${result.targetInfo.neededPoints} more points to reach your target. Consider improving your grades in upcoming courses.`
                    }
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GPACalculator;
