import { useDispatch } from 'react-redux';
import { setCurrentView } from '../redux/slices/uiSlice';

function Dev() {
  const dispatch = useDispatch();

  const navigateTo = (view) => {
    dispatch(setCurrentView(view));
  };
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold text-white mb-6">Developer Information</h1>
      
      <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
        <h2 className="text-2xl font-semibold text-white mb-4">About UnitVerse</h2>
        <p className="text-gray-300 mb-4">
          UnitVerse is a comprehensive utility application built with modern web technologies. It provides a wide range of tools for calculations, conversions, and productivity tasks.
        </p>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
        <h2 className="text-2xl font-semibold text-white mb-4">Tech Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">Frontend Framework</h3>
            <p className="text-gray-300">React 19</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">Build Tool</h3>
            <p className="text-gray-300">Vite</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">State Management</h3>
            <p className="text-gray-300">Redux Toolkit</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">Styling</h3>
            <p className="text-gray-300">Tailwind CSS</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">Notifications</h3>
            <p className="text-gray-300">React Toastify</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">PDF Generation</h3>
            <p className="text-gray-300">jsPDF</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
        <h2 className="text-2xl font-semibold text-white mb-4">Features</h2>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>Unit Converter with 20+ categories</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>Scientific Calculator with advanced functions</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>Multiple financial calculators (Mortgage, Loan, Investment, Savings)</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>Time tools (Stopwatch, Timer, Countdown, World Clock)</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>Productivity tools (Online Notepad, Password Generator, QR Code Generator)</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>Color Picker with palette generation</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>History and Favorites for quick access</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>Dark mode interface</span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>PWA support for offline use</span>
          </li>
        </ul>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
        <h2 className="text-2xl font-semibold text-white mb-4">Project Structure</h2>
        <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-sm text-gray-300">
{`src/
├── components/
│   ├── Calculators/
│   ├── Converters/
│   ├── Tools/
│   └── Layout/
├── redux/
│   ├── slices/
│   └── store.js
├── utils/
│   └── conversionUtils.js
└── App.jsx`}
        </pre>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-semibold text-white mb-4">Development</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-blue-400 mb-2">Getting Started</h3>
            <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-sm text-gray-300">
{`# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint`}
            </pre>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-blue-400 mb-2">License</h3>
            <p className="text-gray-300">
              This project is open source and available under the MIT License.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-semibold text-white mb-4">Related Pages</h2>
        <div className="space-y-2">
          <button 
            onClick={() => navigateTo('privacy')}
            className="block text-blue-400 hover:text-blue-300 underline"
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => navigateTo('terms')}
            className="block text-blue-400 hover:text-blue-300 underline"
          >
            Terms of Service
          </button>
          <button 
            onClick={() => navigateTo('contact')}
            className="block text-blue-400 hover:text-blue-300 underline"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dev;
