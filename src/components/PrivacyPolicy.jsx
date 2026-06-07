import { useNavigate } from 'react-router-dom';

function PrivacyPolicy() {
  const navigate = useNavigate();

  const navigateTo = (view) => {
    navigate(`/${view}`);
  };

  return (
    <div className="max-w-4xl mx-auto mt-24 py-8 px-4">
      <h1 className="text-4xl font-bold text-white mb-6">Privacy Policy</h1>
      
      <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
        <p className="text-gray-300 mb-4">Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-2xl font-semibold text-white mb-4">1. Information We Collect</h2>
        <p className="text-gray-300 mb-4">
          UnitVerse is a client-side application that runs entirely in your browser. We do not collect, store, or transmit any personal data to our servers. All calculations and data are processed locally on your device.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">2. Local Storage</h2>
        <p className="text-gray-300 mb-4">
          Our application uses your browser's local storage to save your preferences, history, and favorites. This data remains on your device and is never shared with third parties. You can clear this data at any time through your browser settings.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">3. Third-Party Services</h2>
        <p className="text-gray-300 mb-4">
          Some features of our application may use third-party services (such as QR code generation APIs). These services may have their own privacy policies, and we encourage you to review them.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">4. Cookies</h2>
        <p className="text-gray-300 mb-4">
          We do not use tracking cookies or similar technologies to track your browsing behavior across different websites.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">5. Data Security</h2>
        <p className="text-gray-300 mb-4">
          Since all data is stored locally on your device, the security of your data depends on the security of your device and browser. We recommend keeping your browser and operating system up to date.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">6. Changes to This Policy</h2>
        <p className="text-gray-300 mb-4">
          We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.
        </p>

        <h2 className="text-2xl font-semibold text-white mb-4">7. Contact Us</h2>
        <p className="text-gray-300 mb-4">
          If you have any questions about this privacy policy, please contact us through our{' '}
          <button 
            onClick={() => navigateTo('contact')}
            className="text-blue-400 hover:text-blue-300 underline"
          >
            contact page
          </button>
          .
        </p>
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-semibold text-white mb-4">Related Pages</h2>
        <div className="space-y-2">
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

export default PrivacyPolicy;
