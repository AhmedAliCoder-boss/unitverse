/* eslint-disable react-hooks/exhaustive-deps, react-hooks/purity, react-hooks/immutability */
import { useState, useEffect } from 'react';
import '../css/calculator.css';

function ScientificCalculator() {
  const [display, setDisplay] = useState('0');
  const [previousCalculation, setPreviousCalculation] = useState('');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [memory, setMemory] = useState(0);
  const [isSecond, setIsSecond] = useState(false);
  const [isRad, setIsRad] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    const handleKeyDown = (e) => {
      e.preventDefault();
      
      // Numbers
      if (e.key >= '0' && e.key <= '9') {
        inputDigit(e.key);
      }
      // Decimal
      else if (e.key === '.') {
        inputDecimal();
      }
      // Operations
      else if (e.key === '+') {
        performOperation('+');
      }
      else if (e.key === '-') {
        performOperation('-');
      }
      else if (e.key === '*') {
        performOperation('×');
      }
      else if (e.key === '/') {
        performOperation('÷');
      }
      // Equals
      else if (e.key === 'Enter' || e.key === '=') {
        handleEquals();
      }
      // Clear
      else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clear();
      }
      // Backspace
      else if (e.key === 'Backspace') {
        if (display.length > 1) {
          setDisplay(display.slice(0, -1));
        } else {
          setDisplay('0');
        }
      }
      // Percentage
      else if (e.key === '%') {
        performOperation('%');
      }
      // Parentheses
      else if (e.key === '(') {
        inputDigit('(');
      }
      else if (e.key === ')') {
        inputDigit(')');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [display, previousValue, operation, waitingForOperand, memory, isSecond, isRad]);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousCalculation('');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
      setPreviousCalculation(formatNumber(display) + ' ' + nextOperation);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
      setPreviousCalculation(formatNumber(newValue) + ' ' + nextOperation);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '^':
        return Math.pow(firstValue, secondValue);
      case '%':
        return firstValue % secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      const resultString = String(newValue);
      setDisplay(resultString);
      setPreviousCalculation(formatNumber(previousValue) + ' ' + operation + ' ' + formatNumber(display));
      
      // Add to history
      setHistory([...history, { calculation: formatNumber(previousValue) + ' ' + operation + ' ' + formatNumber(display), result: resultString }]);
      setHistoryIndex(history.length);
      
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const navigateHistory = (direction) => {
    if (direction === 'back' && historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setDisplay(history[newIndex].result);
      setPreviousCalculation(history[newIndex].calculation);
    } else if (direction === 'forward' && historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setDisplay(history[newIndex].result);
      setPreviousCalculation(history[newIndex].calculation);
    }
  };

  const handleScientific = (func) => {
    const value = parseFloat(display);
    let result;
    const radValue = isRad ? value : value * (Math.PI / 180);

    switch (func) {
      case 'sin':
        result = Math.sin(radValue);
        break;
      case 'cos':
        result = Math.cos(radValue);
        break;
      case 'tan':
        result = Math.tan(radValue);
        break;
      case 'asin':
        result = Math.asin(value);
        if (!isRad) result = result * (180 / Math.PI);
        break;
      case 'acos':
        result = Math.acos(value);
        if (!isRad) result = result * (180 / Math.PI);
        break;
      case 'atan':
        result = Math.atan(value);
        if (!isRad) result = result * (180 / Math.PI);
        break;
      case 'sinh':
        result = Math.sinh(value);
        break;
      case 'cosh':
        result = Math.cosh(value);
        break;
      case 'tanh':
        result = Math.tanh(value);
        break;
      case 'asinh':
        result = Math.asinh(value);
        break;
      case 'acosh':
        result = Math.acosh(value);
        break;
      case 'atanh':
        result = Math.atanh(value);
        break;
      case 'sec':
        result = 1 / Math.cos(radValue);
        break;
      case 'csc':
        result = 1 / Math.sin(radValue);
        break;
      case 'cot':
        result = 1 / Math.tan(radValue);
        break;
      case 'asec':
        result = Math.acos(1 / value);
        if (!isRad) result = result * (180 / Math.PI);
        break;
      case 'acsc':
        result = Math.asin(1 / value);
        if (!isRad) result = result * (180 / Math.PI);
        break;
      case 'acot':
        result = Math.atan(1 / value);
        if (!isRad) result = result * (180 / Math.PI);
        break;
      case 'log':
        result = Math.log10(value);
        break;
      case 'log2':
        result = Math.log2(value);
        break;
      case 'ln':
        result = Math.log(value);
        break;
      case 'sqrt':
        result = Math.sqrt(value);
        break;
      case 'cbrt':
        result = Math.cbrt(value);
        break;
      case 'square':
        result = Math.pow(value, 2);
        break;
      case 'cube':
        result = Math.pow(value, 3);
        break;
      case 'power':
        result = Math.pow(value, 2);
        break;
      case 'inverse':
        result = 1 / value;
        break;
      case 'factorial':
        result = factorial(value);
        break;
      case 'pi':
        result = Math.PI;
        break;
      case 'e':
        result = Math.E;
        break;
      case 'ee':
        result = display + 'e';
        break;
      case 'rand':
        result = Math.random();
        break;
      case 'exp':
        result = Math.exp(value);
        break;
      case 'exp10':
        result = Math.pow(10, value);
        break;
      case 'abs':
        result = Math.abs(value);
        break;
      case 'floor':
        result = Math.floor(value);
        break;
      case 'ceil':
        result = Math.ceil(value);
        break;
      case 'round':
        result = Math.round(value);
        break;
      case 'gcd':
        result = gcd(Math.floor(value), Math.floor(previousValue || value));
        break;
      case 'lcm':
        result = lcm(Math.floor(value), Math.floor(previousValue || value));
        break;
      case 'npr':
        result = nPr(Math.floor(value), Math.floor(previousValue || value));
        break;
      case 'ncr':
        result = nCr(Math.floor(value), Math.floor(previousValue || value));
        break;
      default:
        return;
    }
    
    setDisplay(String(result));
    setWaitingForOperand(true);
  };

  const factorial = (n) => {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const gcd = (a, b) => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      let t = b;
      b = a % b;
      a = t;
    }
    return a;
  };

  const lcm = (a, b) => {
    if (a === 0 || b === 0) return 0;
    return Math.abs((a * b) / gcd(a, b));
  };

  const nPr = (n, r) => {
    if (r > n || r < 0) return 0;
    return factorial(n) / factorial(n - r);
  };

  const nCr = (n, r) => {
    if (r > n || r < 0) return 0;
    return factorial(n) / (factorial(r) * factorial(n - r));
  };

  const handleSign = () => {
    setDisplay(String(-parseFloat(display)));
  };

  const handleMemory = (action) => {
    const value = parseFloat(display);
    switch (action) {
      case 'mc':
        setMemory(0);
        break;
      case 'm+':
        setMemory(memory + value);
        break;
      case 'm-':
        setMemory(memory - value);
        break;
      case 'mr':
        setDisplay(String(memory));
        setWaitingForOperand(true);
        break;
    }
  };

  const formatNumber = (num) => {
    const str = String(num);
    if (str.includes('.')) {
      const parts = str.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return parts.join('.');
    }
    return str.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const getTrigLabel = (base) => {
    if (isSecond) return base + '⁻¹';
    return base;
  };

  const getHyperbolicLabel = (base) => {
    if (isSecond) return base + '⁻¹';
    return base;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-5xl">
        <div className="bg-gray-900 rounded-2xl shadow-2xl p-2 sm:p-4 border border-gray-700">
          {/* Display */}
          <div className="bg-gray-800 rounded-2xl p-4 mb-4">
            <div className="flex justify-between items-start mb-2">
              <div className="text-gray-400 text-sm font-mono">
                {previousCalculation}
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => navigateHistory('back')} 
                  className="calc-btn nav-btn-no-bg"
                  disabled={historyIndex <= 0}
                  title="Previous result"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button 
                  onClick={() => navigateHistory('forward')} 
                  className="calc-btn nav-btn-no-bg"
                  disabled={historyIndex >= history.length - 1}
                  title="Next result"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="text-right text-4xl font-mono text-blue-300 font-light tracking-wider break-all" 
                 style={{ textShadow: '0 0 20px rgba(147, 197, 253, 0.5)' }}>
              {formatNumber(display)}
            </div>
          </div>

          {/* Calculator Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            {/* Left Side - Scientific Functions */}
            <div className="grid grid-cols-5 sm:grid-cols-5 gap-1 sm:gap-2 flex-1">
              {/* Row 1 */}
              <button onClick={() => setIsSecond(!isSecond)} className={`calc-btn ${isSecond ? 'calc-btn-blue' : 'calc-btn-gray'}`}>
                2nd
              </button>
              <button onClick={() => inputDigit('(')} className="calc-btn calc-btn-gray">
                (
              </button>
              <button onClick={() => inputDigit(')')} className="calc-btn calc-btn-gray">
                )
              </button>
              <button onClick={() => performOperation('%')} className="calc-btn calc-btn-gray">
                %
              </button>
              <button onClick={() => handleMemory('mc')} className="calc-btn calc-btn-gray">
                mc
              </button>

              {/* Row 2 */}
              <button onClick={() => handleMemory('m+')} className="calc-btn calc-btn-gray">
                m+
              </button>
              <button onClick={() => handleMemory('m-')} className="calc-btn calc-btn-gray">
                m-
              </button>
              <button onClick={() => handleMemory('mr')} className="calc-btn calc-btn-gray">
                mr
              </button>
              <button onClick={() => handleScientific('inverse')} className="calc-btn calc-btn-blue">
                1/x
              </button>
              <button onClick={() => handleScientific('square')} className="calc-btn calc-btn-blue">
                x²
              </button>

              {/* Row 3 */}
              <button onClick={() => handleScientific('cube')} className="calc-btn calc-btn-blue">
                x³
              </button>
              <button onClick={() => handleScientific('power')} className="calc-btn calc-btn-blue">
                yˣ
              </button>
              <button onClick={() => handleScientific('factorial')} className="calc-btn calc-btn-gray">
                x!
              </button>
              <button onClick={() => handleScientific('sqrt')} className="calc-btn calc-btn-blue">
                √
              </button>
              <button onClick={() => handleScientific('cbrt')} className="calc-btn calc-btn-blue">
                x√y
              </button>

              {/* Row 4 */}
              <button onClick={() => handleScientific('log')} className="calc-btn calc-btn-gray">
                log
              </button>
              <button onClick={() => handleScientific('ln')} className="calc-btn calc-btn-gray">
                ln
              </button>
              <button onClick={() => handleScientific(isSecond ? 'asec' : 'sec')} className="calc-btn calc-btn-gray">
                {isSecond ? 'sec⁻¹' : 'sec'}
              </button>
              <button onClick={() => handleScientific(isSecond ? 'acsc' : 'csc')} className="calc-btn calc-btn-gray">
                {isSecond ? 'csc⁻¹' : 'csc'}
              </button>
              <button onClick={() => handleScientific(isSecond ? 'acot' : 'cot')} className="calc-btn calc-btn-gray">
                {isSecond ? 'cot⁻¹' : 'cot'}
              </button>

              {/* Row 5 */}
              <button onClick={() => handleScientific(isSecond ? 'asin' : 'sin')} className="calc-btn calc-btn-gray">
                {getTrigLabel('sin')}
              </button>
              <button onClick={() => handleScientific(isSecond ? 'acos' : 'cos')} className="calc-btn calc-btn-gray">
                {getTrigLabel('cos')}
              </button>
              <button onClick={() => handleScientific(isSecond ? 'atan' : 'tan')} className="calc-btn calc-btn-gray">
                {getTrigLabel('tan')}
              </button>
              <button onClick={() => handleScientific('log2')} className="calc-btn calc-btn-gray">
                log₂
              </button>
              <button onClick={() => handleScientific('exp')} className="calc-btn calc-btn-blue">
                eˣ
              </button>

              {/* Row 6 */}
              <button onClick={() => handleScientific(isSecond ? 'asinh' : 'sinh')} className="calc-btn calc-btn-gray">
                {getHyperbolicLabel('sinh')}
              </button>
              <button onClick={() => handleScientific(isSecond ? 'acosh' : 'cosh')} className="calc-btn calc-btn-gray">
                {getHyperbolicLabel('cosh')}
              </button>
              <button onClick={() => handleScientific(isSecond ? 'atanh' : 'tanh')} className="calc-btn calc-btn-gray">
                {getHyperbolicLabel('tanh')}
              </button>
              <button onClick={() => handleScientific('exp10')} className="calc-btn calc-btn-blue">
                10ˣ
              </button>
              <button onClick={() => setIsRad(!isRad)} className={`calc-btn ${isRad ? 'calc-btn-blue' : 'calc-btn-gray'}`}>
                {isRad ? 'Rad' : 'Deg'}
              </button>

              {/* Row 7 */}
              <button onClick={() => handleScientific('abs')} className="calc-btn calc-btn-gray">
                |x|
              </button>
              <button onClick={() => handleScientific('floor')} className="calc-btn calc-btn-gray">
                ⌊x⌋
              </button>
              <button onClick={() => handleScientific('ceil')} className="calc-btn calc-btn-gray">
                ⌈x⌉
              </button>
              <button onClick={() => handleScientific('round')} className="calc-btn calc-btn-gray">
                round
              </button>
              <button onClick={() => handleScientific('gcd')} className="calc-btn calc-btn-gray">
                gcd
              </button>

              {/* Row 8 */}
              <button onClick={() => handleScientific('lcm')} className="calc-btn calc-btn-gray">
                lcm
              </button>
              <button onClick={() => handleScientific('npr')} className="calc-btn calc-btn-gray">
                nPr
              </button>
              <button onClick={() => handleScientific('ncr')} className="calc-btn calc-btn-gray">
                nCr
              </button>
              <button onClick={() => handleScientific('pi')} className="calc-btn calc-btn-gray">
                Π
              </button>
              <button onClick={() => handleScientific('ee')} className="calc-btn calc-btn-gray">
                EE
              </button>

              {/* Row 9 */}
              <button onClick={() => handleScientific('rand')} className="calc-btn calc-btn-gray">
                Rand
              </button>
            </div>

            {/* Right Side - Numbers and Basic Operations */}
            <div className="grid grid-cols-4 gap-1 sm:gap-2 flex-1">
              {/* Row 1 */}
              <button onClick={() => clear()} className="calc-btn calc-btn-red">
                C
              </button>
              <button onClick={() => handleSign()} className="calc-btn calc-btn-gray">
                +/-
              </button>
              <button onClick={() => performOperation('÷')} className="calc-btn calc-btn-gray">
                ÷
              </button>
              <button onClick={() => performOperation('×')} className="calc-btn calc-btn-gray">
                ×
              </button>

              {/* Row 2 */}
              <button onClick={() => inputDigit('7')} className="calc-btn calc-btn-gray">
                7
              </button>
              <button onClick={() => inputDigit('8')} className="calc-btn calc-btn-gray">
                8
              </button>
              <button onClick={() => inputDigit('9')} className="calc-btn calc-btn-gray">
                9
              </button>
              <button onClick={() => performOperation('-')} className="calc-btn calc-btn-gray">
                −
              </button>

              {/* Row 3 */}
              <button onClick={() => inputDigit('4')} className="calc-btn calc-btn-gray">
                4
              </button>
              <button onClick={() => inputDigit('5')} className="calc-btn calc-btn-gray">
                5
              </button>
              <button onClick={() => inputDigit('6')} className="calc-btn calc-btn-gray">
                6
              </button>
              <button onClick={() => performOperation('+')} className="calc-btn calc-btn-gray">
                +
              </button>

              {/* Row 4 */}
              <button onClick={() => inputDigit('1')} className="calc-btn calc-btn-gray">
                1
              </button>
              <button onClick={() => inputDigit('2')} className="calc-btn calc-btn-gray">
                2
              </button>
              <button onClick={() => inputDigit('3')} className="calc-btn calc-btn-gray">
                3
              </button>
              <button onClick={() => handleEquals()} className="calc-btn calc-btn-red">
                =
              </button>

              {/* Row 5 */}
              <button onClick={() => inputDigit('0')} className="calc-btn calc-btn-gray col-span-2">
                0
              </button>
              <button onClick={() => inputDecimal()} className="calc-btn calc-btn-gray">
                .
              </button>
              <button onClick={() => handleScientific('e')} className="calc-btn calc-btn-gray">
                e
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ScientificCalculator;
