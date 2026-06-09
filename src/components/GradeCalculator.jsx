/* eslint-disable react-hooks/exhaustive-deps, react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import ResultDetails from './ResultDetails';

function GradeCalculator() {
  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem('gradeCalculatorAssignments');
    return saved ? JSON.parse(saved) : [{ name: '', grade: '', weight: '' }];
  });
  const [result, setResult] = useState(null);

  const formula = 'Weighted Grade = Σ(grade × weight / 100)';
  const steps = 'Multiply each assignment grade by its weight percentage, sum the weighted values, and divide by 100 if weights are not already normalized.';
  const [showWhatIf, setShowWhatIf] = useState(false);
  const [targetGrade, setTargetGrade] = useState('');
  const [whatIfResult, setWhatIfResult] = useState(null);
  const [error, setError] = useState('');

  const addAssignment = () => {
    setAssignments([...assignments, { name: '', grade: '', weight: '' }]);
  };

  const removeAssignment = (index) => {
    const newAssignments = assignments.filter((_, i) => i !== index);
    setAssignments(newAssignments);
    localStorage.setItem('gradeCalculatorAssignments', JSON.stringify(newAssignments));
  };

  const updateAssignment = (index, field, value) => {
    const newAssignments = [...assignments];
    newAssignments[index][field] = value;
    setAssignments(newAssignments);
    localStorage.setItem('gradeCalculatorAssignments', JSON.stringify(newAssignments));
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

  // Auto-calculate when assignments change
  useEffect(() => {
    calculate();
  }, [assignments]);

  const calculateWhatIf = () => {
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

    const target = parseFloat(targetGrade);
    if (isNaN(target) || totalWeight >= 100) {
      setWhatIfResult(null);
      return;
    }

    const remainingWeight = 100 - totalWeight;
    const neededGrade = (target - weightedSum) / (remainingWeight / 100);

    setWhatIfResult({
      neededGrade: neededGrade.toFixed(2),
      remainingWeight: remainingWeight.toFixed(2),
      possible: neededGrade <= 100
    });
  };

  const clear = () => {
    setAssignments([{ name: '', grade: '', weight: '' }]);
    setResult(null);
    setWhatIfResult(null);
    setTargetGrade('');
    setError('');
    localStorage.removeItem('gradeCalculatorAssignments');
  };

  const addPreset = (preset) => {
    setAssignments(preset);
    setResult(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addAssignment();
    }
  };

  const exportToCSV = () => {
    if (!result) return;
    
    const headers = ['Assignment Name', 'Grade', 'Weight (%)', 'Weighted Score'];
    const rows = assignments
      .filter(a => a.grade && a.weight)
      .map(a => {
        const grade = parseFloat(a.grade);
        const weight = parseFloat(a.weight);
        const weighted = (grade * weight / 100).toFixed(2);
        return [a.name || 'Unnamed', grade, weight, weighted];
      });
    
    rows.push(['', '', 'Final Grade', result.finalGrade]);
    rows.push(['', '', 'Letter Grade', result.letterGrade]);
    
    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'grades.csv';
    link.click();
  };

  const exportToPDF = () => {
    if (!result) return;
    
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    
    // Title
    doc.setFontSize(20);
    doc.setTextColor(59, 130, 246);
    doc.text('Grade Calculator Report', pageWidth / 2, 20, { align: 'center' });
    
    // Final Grade
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('Final Grade', pageWidth / 2, 35, { align: 'center' });
    
    doc.setFontSize(32);
    doc.setTextColor(result.letterGrade === 'A' ? 34 : result.letterGrade === 'B' ? 59 : result.letterGrade === 'C' ? 234 : result.letterGrade === 'D' ? 249 : 239,
                   result.letterGrade === 'A' ? 197 : result.letterGrade === 'B' ? 130 : result.letterGrade === 'C' ? 179 : result.letterGrade === 'D' ? 115 : 68,
                   result.letterGrade === 'A' ? 94 : result.letterGrade === 'B' ? 246 : result.letterGrade === 'C' ? 8 : result.letterGrade === 'D' ? 22 : 68);
    doc.text(`${result.finalGrade}%`, pageWidth / 2, 50, { align: 'center' });
    
    doc.setFontSize(24);
    doc.text(result.letterGrade, pageWidth / 2, 62, { align: 'center' });
    
    // Assignments Table
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Assignments', 20, 80);
    
    const tableData = assignments
      .filter(a => a.grade && a.weight)
      .map(a => {
        const grade = parseFloat(a.grade);
        const weight = parseFloat(a.weight);
        const weighted = (grade * weight / 100).toFixed(2);
        return [a.name || 'Unnamed', grade.toString(), weight.toString(), weighted];
      });
    
    // Table headers
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('Assignment', 20, 90);
    doc.text('Grade', 80, 90);
    doc.text('Weight %', 120, 90);
    doc.text('Weighted', 160, 90);
    
    // Table rows
    doc.setTextColor(0, 0, 0);
    let y = 100;
    tableData.forEach(row => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.text(row[0], 20, y);
      doc.text(row[1], 80, y);
      doc.text(row[2], 120, y);
      doc.text(row[3], 160, y);
      y += 10;
    });
    
    // Summary
    y += 10;
    if (y > 260) {
      doc.addPage();
      y = 20;
    }
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text(`Total Weight: ${result.totalWeight}%`, 20, y);
    doc.text(`Letter Grade: ${result.letterGrade}`, 20, y + 10);
    
    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, pageWidth / 2, 285, { align: 'center' });
    
    doc.save('grades.pdf');
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Grade Calculator
          </h1>

          {/* Quick Presets */}
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Quick Presets
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => addPreset([
                  { name: 'Quiz 1', grade: '', weight: '10' },
                  { name: 'Quiz 2', grade: '', weight: '10' },
                  { name: 'Midterm', grade: '', weight: '30' },
                  { name: 'Final', grade: '', weight: '40' },
                  { name: 'Homework', grade: '', weight: '10' }
                ])}
                className="px-3 py-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium transition-all"
              >
                Standard Class
              </button>
              <button
                onClick={() => addPreset([
                  { name: 'Test 1', grade: '', weight: '25' },
                  { name: 'Test 2', grade: '', weight: '25' },
                  { name: 'Test 3', grade: '', weight: '25' },
                  { name: 'Final', grade: '', weight: '25' }
                ])}
                className="px-3 py-1.5 bg-purple-500 text-white rounded-lg hover:bg-purple-600 text-sm font-medium transition-all"
              >
                4 Tests
              </button>
              <button
                onClick={() => addPreset([
                  { name: 'Midterm', grade: '', weight: '50' },
                  { name: 'Final', grade: '', weight: '50' }
                ])}
                className="px-3 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm font-medium transition-all"
              >
                2 Exams
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border-2 border-red-200 dark:border-red-800">
              <p className="text-red-800 dark:text-red-200 font-semibold text-sm">
                ⚠️ {error}
              </p>
            </div>
          )}

          {/* Weight Progress Bar */}
          {result && (
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Total Weight
                </label>
                <span className={`text-sm font-bold ${
                  result.totalWeight === 100 ? 'text-green-600 dark:text-green-400' :
                  result.totalWeight > 100 ? 'text-red-600 dark:text-red-400' :
                  'text-yellow-600 dark:text-yellow-400'
                }`}>
                  {result.totalWeight}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-300 ${
                    result.totalWeight === 100 ? 'bg-green-500' :
                    result.totalWeight > 100 ? 'bg-red-500' :
                    'bg-yellow-500'
                  }`}
                  style={{ width: `${Math.min(result.totalWeight, 100)}%` }}
                />
              </div>
              {result.totalWeight !== 100 && (
                <p className={`text-xs mt-2 ${
                  result.totalWeight > 100 ? 'text-red-600 dark:text-red-400' :
                  'text-yellow-600 dark:text-yellow-400'
                }`}>
                  {result.totalWeight > 100 
                    ? '⚠️ Weights exceed 100%' 
                    : `⚠️ ${100 - result.totalWeight}% remaining`}
                </p>
              )}
            </div>
          )}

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
                    onKeyDown={(e) => handleKeyDown(e, index)}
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

          <div className="flex gap-3 mb-6">
            <button
              onClick={addAssignment}
              className="flex-1 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all font-medium"
            >
              + Add Assignment
            </button>
            <button
              onClick={() => setShowWhatIf(!showWhatIf)}
              className="flex-1 px-4 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-all font-medium"
            >
              {showWhatIf ? 'Hide What-If' : 'What-If Calculator'}
            </button>
          </div>

          {/* What-If Calculator */}
          {showWhatIf && (
            <div className="mb-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-2 border-purple-200 dark:border-purple-800">
              <h3 className="text-lg font-bold text-purple-800 dark:text-purple-200 mb-3">
                What-If Calculator
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Calculate what grade you need on remaining assignments to reach your target.
              </p>
              <div className="flex gap-3 mb-3">
                <input
                  type="number"
                  value={targetGrade}
                  onChange={(e) => setTargetGrade(e.target.value)}
                  placeholder="Target grade (e.g., 90)"
                  min="0"
                  max="100"
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                <button
                  onClick={calculateWhatIf}
                  className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-medium transition-all"
                >
                  Calculate
                </button>
              </div>
              {whatIfResult && (
                <div className={`p-3 rounded-lg ${
                  whatIfResult.possible ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                }`}>
                  {whatIfResult.possible ? (
                    <p className="text-green-800 dark:text-green-200 font-semibold">
                      You need <strong>{whatIfResult.neededGrade}%</strong> on the remaining {whatIfResult.remainingWeight}% to reach {targetGrade}%
                    </p>
                  ) : (
                    <p className="text-red-800 dark:text-red-200 font-semibold">
                      ❌ Not possible to reach {targetGrade}% with remaining {whatIfResult.remainingWeight}%
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex gap-3 mb-6">
            <button
              onClick={clear}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-700 transition-all font-medium shadow-md"
            >
              Clear All
            </button>
            {result && (
              <>
                <button
                  onClick={exportToCSV}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-md"
                >
                  Export CSV
                </button>
                <button
                  onClick={exportToPDF}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all font-medium shadow-md"
                >
                  Export PDF
                </button>
              </>
            )}
          </div>

          {result && (
            <>
              {/* Grade Distribution */}
              <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl border-2 border-blue-200 dark:border-blue-800">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  Final Grade
                </label>
                <div className="text-center mb-4">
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
                <ResultDetails formula={formula} steps={steps} />

                {/* Grade Distribution Bar */}
                <div className="mt-6">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    Grade Distribution
                  </label>
                  <div className="space-y-2">
                    {assignments
                      .filter(a => a.grade && a.weight)
                      .map((assign, idx) => {
                        const grade = parseFloat(assign.grade);
                        const weight = parseFloat(assign.weight);
                        const weighted = (grade * weight / 100).toFixed(2);
                        const barWidth = (weighted / parseFloat(result.finalGrade)) * 100;
                        return (
                          <div key={idx} className="flex items-center gap-2">
                            <div className="flex-1">
                              <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                                <span>{assign.name || `Assignment ${idx + 1}`}</span>
                                <span>{weighted} ({weight}%)</span>
                              </div>
                              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full ${
                                    grade >= 90 ? 'bg-green-500' :
                                    grade >= 80 ? 'bg-blue-500' :
                                    grade >= 70 ? 'bg-yellow-500' :
                                    grade >= 60 ? 'bg-orange-500' :
                                    'bg-red-500'
                                  }`}
                                  style={{ width: `${Math.min(barWidth, 100)}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default GradeCalculator;
