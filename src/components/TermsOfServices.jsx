import { useDispatch } from 'react-redux';
import { setCurrentView } from '../redux/slices/uiSlice';

function TermsOfServices() {
  const dispatch = useDispatch();

  const navigateTo = (view) => {
    dispatch(setCurrentView(view));
  };
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold text-white mb-6">Terms of Service</h1>
      
      <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
        <p className="text-gray-300 mb-4">Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
        <p className="text-gray-300 mb-4">
          By accessing and using UnitVerse, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, please do not use this service.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">2. Use License</h2>
        <p className="text-gray-300 mb-4">
          Permission is granted to use UnitVerse for personal, non-commercial purposes only. You may not modify, copy, distribute, sell, or lease any part of this service without written permission from the developers.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">3. Disclaimer</h2>
        <p className="text-gray-300 mb-4">
          The materials and information on UnitVerse are provided "as is". We make no warranties, expressed or implied, and hereby disclaim all warranties regarding the accuracy, reliability, or completeness of any information or calculations provided.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">4. Accuracy of Calculations</h2>
        <p className="text-gray-300 mb-4">
          While we strive to provide accurate calculations, UnitVerse is not a substitute for professional advice. For important decisions, especially those related to health, finance, or legal matters, please consult with a qualified professional.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">5. Limitations</h2>
        <p className="text-gray-300 mb-4">
          In no event shall we be liable for any damages arising out of the use or inability to use the materials on UnitVerse, even if we have been notified of the possibility of such damages.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">6. User Conduct</h2>
        <p className="text-gray-300 mb-4">
          You agree not to use UnitVerse for any unlawful purpose or in any way that could damage the service or interfere with other users' use of the service.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">7. Modifications</h2>
        <p className="text-gray-300 mb-4">
          We reserve the right to modify these terms at any time. Your continued use of the service after such modifications constitutes your acceptance of the new terms.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">8. Governing Law</h2>
        <p className="text-gray-300 mb-4">
          These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which the service operates.
        </p>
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
            onClick={() => navigateTo('contact')}
            className="block text-blue-400 hover:text-blue-300 underline"
          >
            Contact Us
          </button>
          <button 
            onClick={() => navigateTo('dev')}
            className="block text-blue-400 hover:text-blue-300 underline"
          >
            Developer Information
          </button>
        </div>
      </div>
    </div>
  );
}

export default TermsOfServices;
