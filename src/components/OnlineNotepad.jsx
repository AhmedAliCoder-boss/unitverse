import { useState, useEffect } from 'react';

function OnlineNotepad() {
  const [content, setContent] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedContent = localStorage.getItem('notepad-content');
    if (savedContent) {
      setContent(savedContent);
    }
  }, []);

  const handleChange = (e) => {
    setContent(e.target.value);
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem('notepad-content', content);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClear = () => {
    setContent('');
    localStorage.removeItem('notepad-content');
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'notepad.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Online Notepad
            </h1>
            {saved && (
              <span className="text-green-600 dark:text-green-400 font-medium">
                ✓ Saved
              </span>
            )}
          </div>

          <textarea
            value={content}
            onChange={handleChange}
            placeholder="Start typing your notes here..."
            rows={20}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none font-mono"
          />

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-md"
            >
              Save to Browser
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all font-medium shadow-md"
            >
              Download
            </button>
            <button
              onClick={handleClear}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all font-medium shadow-md"
            >
              Clear
            </button>
          </div>

          <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg text-sm text-gray-600 dark:text-gray-400">
            <p><strong>Note:</strong> Your notes are automatically saved to your browser's local storage when you click "Save to Browser". They will persist even after closing the browser.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OnlineNotepad;
