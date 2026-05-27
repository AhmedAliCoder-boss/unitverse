import { useState } from 'react';

function GradeCalculator() {
  const [assignments, setAssignments] = useState([
    { name: '', grade: '', weight: '' }
  ]);
  const [result, setResult] = useState(null);

  const addAssignment = () => {
    setAssignments([...assignments, { name: '', grade: '', weight: '' }]);
  };

  const removeAssignment = (index) => {
    const newAssignments = assignments.filter((_, i) => i !== index);
    setAssignments(newAssignments);
  };

  const updateAssignment = (index, field, value) => {
    const newAssignments = [...assignments];
    newAssignments[index][field] = value;
    setAssignments(newAssignments);
  };

  const calculate = () => {
    let totalWeight = 0;
    let weightedSum = 0;

    assignments.forEach(assign => {
      const grade = parseFloat(assign.grade);
      const weight = parseFloat(assign.weight);

      if (!isNaN(grade) && !isNaN(weight) && weight > 0) {
        weightedSum += grade * (weight / 100);
        totalWeight += weight;
      }
    });

    if (totalWeight === 0) {
      setResult(null);
      return;
    }

    const finalGrade = weightedSum;
    let letterGrade;

    if (finalGrade >= 90) letterGrade = 'A';
    else if (finalGrade >= 80) letterGrade = 'B';
    else if (finalGrade >= 70) letterGrade = 'C';
    else if (finalGrade >= 60) letterGrade = 'D';
    else letterGrade = 'F';

    setResult({
      finalGrade: finalGrade.toFixed(2),
      letterGrade,
      totalWeight
    });
  };

  const clear = () => {
    setAssignments([{ name: '', grade: '', weight: '' }]);
    setResult(null);
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Grade Calculator
          </h1>

          <div className="space-y-4 mb-6">
            {assignments.map((assign, index) => (
              <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input
                    type="text"
                    value={assign.name}
                    onChange={(e) => updateAssignment(index, 'name', e.target.value)}
                    placeholder="Assignment name"
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  />
                  <input
                    type="number"
                    value={assign.grade}
                    onChange={(e) => updateAssignment(index, 'grade', e.target.value)}
                    placeholder="Grade (0-100)"
                    min="0"
                    max="100"
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  />
                  <input
                    type="number"
                    value={assign.weight}
                    onChange={(e) => updateAssignment(index, 'weight', e.target.value)}
                    placeholder="Weight %"
                    min="0"
                    max="100"
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  />
                  <button
                    onClick={() => removeAssignment(index)}
                    className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={addAssignment}
            className="w-full mb-6 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-medium"
          >
            + Add Assignment
          </button>

          <div className="flex gap-3 mb-6">
            <button
              onClick={calculate}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-md"
            >
              Calculate Final Grade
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
                Final Grade
              </label>
              <div className="text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {result.finalGrade}%
                </div>
                <div className={`inline-block px-6 py-3 rounded-full text-white font-bold text-2xl ${
                  result.letterGrade === 'A' ? 'bg-green-500' :
                  result.letterGrade === 'B' ? 'bg-blue-500' :
                  result.letterGrade === 'C' ? 'bg-yellow-500' :
                  result.letterGrade === 'D' ? 'bg-orange-500' :
                  'bg-red-500'
                }`}>
                  {result.letterGrade}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GradeCalculator;
