import { useDispatch } from 'react-redux';
import { setCurrentView } from '../redux/slices/uiSlice';

function Home() {
  const dispatch = useDispatch();

  const calculators = [
    {
      category: 'Math Calculators',
      items: [
        { name: 'Scientific Calculator', view: 'calculator', icon: '🧮' },
        { name: 'Percentage Calculator', view: 'percentage', icon: '📊' },
        { name: 'Fraction Calculator', view: 'fraction', icon: '➗' },
        { name: 'Average Calculator', view: 'average', icon: '📈' },
        { name: 'Ratio Calculator', view: 'ratio', icon: '🔢' },
        { name: 'Percentage Change Calculator', view: 'percentagechange', icon: '📉' },
      ]
    },
    {
      category: 'Financial Calculators',
      items: [
        { name: 'Mortgage Calculator', view: 'mortgage', icon: '🏠' },
        { name: 'Compound Interest Calculator', view: 'compound', icon: '💰' },
        { name: 'Investment Calculator', view: 'investment', icon: '📈' },
        { name: 'Savings Calculator', view: 'savings', icon: '💵' },
        { name: 'Loan Calculator', view: 'loan', icon: '💳' },
        { name: 'Discount Calculator', view: 'discount', icon: '🏷️' },
        { name: 'Tip Calculator', view: 'tip', icon: '💸' },
        { name: 'Markup Calculator', view: 'markup', icon: '📊' },
        { name: 'Margin Calculator', view: 'margin', icon: '📊' },
        { name: 'Breakeven Calculator', view: 'breakeven', icon: '📊' },
      ]
    },
    {
      category: 'Health & Education',
      items: [
        { name: 'BMI Calculator', view: 'bmi', icon: '⚖️' },
        { name: 'Grade Calculator', view: 'grade', icon: '📝' },
        { name: 'GPA Calculator', view: 'gpa', icon: '🎓' },
        { name: 'Age Calculator', view: 'age', icon: '🎂' },
      ]
    },
    {
      category: 'Date & Time',
      items: [
        { name: 'Date Calculator', view: 'date', icon: '📅' },
        { name: 'Time Calculator', view: 'timecalc', icon: '⏰' },
        { name: 'Stopwatch', view: 'stopwatch', icon: '⏱️' },
        { name: 'Timer', view: 'timer', icon: '⏲️' },
        { name: 'Countdown', view: 'countdown', icon: '🕐' },
        { name: 'World Clock', view: 'worldclock', icon: '🌍' },
      ]
    },
    {
      category: 'Geometry & Physics',
      items: [
        { name: 'Area Calculator', view: 'area', icon: '📐' },
        { name: 'Volume Calculator', view: 'volume', icon: '📦' },
        { name: 'Perimeter Calculator', view: 'perimeter', icon: '�' },
        { name: 'Speed Calculator', view: 'speed', icon: '🚗' },
        { name: 'Fuel Calculator', view: 'fuel', icon: '⛽' },
      ]
    },
    {
      category: 'Converters',
      items: [
        { name: 'Unit Converter', view: 'converter', icon: '🔄' },
        { name: 'Temperature Converter', view: 'temperature', icon: '🌡️' },
      ]
    },
    {
      category: 'Tools',
      items: [
        { name: 'Online Notepad', view: 'notepad', icon: '📋' },
        { name: 'Conversion Charts', view: 'reference', icon: '📚' },
        { name: 'Password Generator', view: 'password', icon: '🔐' },
        { name: 'QR Code Generator', view: 'qrcode', icon: '📱' },
        { name: 'Color Picker', view: 'colorpicker', icon: '🎨' },
      ]
    }
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800 dark:text-white">
          Online Calculators & Tools
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
          Free online calculators, converters, and tools
        </p>

        <div className="space-y-10">
          {calculators.map((section, index) => (
            <div key={index}>
              <h2 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-200 border-b-2 border-blue-500 pb-2">
                {section.category}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {section.items.map((item, itemIndex) => (
                  <button
                    key={itemIndex}
                    onClick={() => dispatch(setCurrentView(item.view))}
                    className="h-24 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 text-left border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 group flex flex-col items-center justify-center"
                  >
                    <span className="text-3xl group-hover:scale-110 transition-transform mb-2">
                      {item.icon}
                    </span>
                    <span className="text-sm text-gray-800 dark:text-white font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-center">
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
