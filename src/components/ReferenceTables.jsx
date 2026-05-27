import { useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AsciiTable from './tables/AsciiTable';
import ColorTable from './tables/ColorTable';
import HtmlEntitiesTable from './tables/HtmlEntitiesTable';
import MathConstantsTable from './tables/MathConstantsTable';
import ChemicalElementsTable from './tables/ChemicalElementsTable';
import UnitConversionsTable from './tables/UnitConversionsTable';

function ReferenceTables() {
  const [activeTab, setActiveTab] = useState('ascii');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Helper functions
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Conversion Charts
          </h1>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-4 flex-wrap">
            <button
              onClick={() => { setActiveTab('ascii'); setSearchQuery(''); setSortConfig({ key: null, direction: 'asc' }); }}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'ascii'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500'
              }`}
            >
              ASCII Table
            </button>
            <button
              onClick={() => { setActiveTab('rgb'); setSearchQuery(''); setSortConfig({ key: null, direction: 'asc' }); }}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'rgb'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500'
              }`}
            >
              RGB Color Codes
            </button>
            <button
              onClick={() => { setActiveTab('html'); setSearchQuery(''); setSortConfig({ key: null, direction: 'asc' }); }}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'html'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500'
              }`}
            >
              HTML Entities
            </button>
            <button
              onClick={() => { setActiveTab('math'); setSearchQuery(''); setSortConfig({ key: null, direction: 'asc' }); }}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'math'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500'
              }`}
            >
              Math Constants
            </button>
            <button
              onClick={() => { setActiveTab('chemistry'); setSearchQuery(''); setSortConfig({ key: null, direction: 'asc' }); }}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'chemistry'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500'
              }`}
            >
              Chemical Elements
            </button>
            <button
              onClick={() => { setActiveTab('units'); setSearchQuery(''); setSortConfig({ key: null, direction: 'asc' }); }}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'units'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500'
              }`}
            >
              Unit Conversions
            </button>
          </div>

          {/* Search Bar */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          {/* ASCII Table */}
          {activeTab === 'ascii' && (
            <AsciiTable 
              onCopy={handleCopy}
              sortConfig={sortConfig}
              onSort={handleSort}
              searchQuery={searchQuery}
            />
          )}

          {/* RGB Color Codes */}
          {activeTab === 'rgb' && (
            <ColorTable 
              onCopy={handleCopy}
              sortConfig={sortConfig}
              onSort={handleSort}
              searchQuery={searchQuery}
            />
          )}

          {/* HTML Entities */}
          {activeTab === 'html' && (
            <HtmlEntitiesTable 
              onCopy={handleCopy}
              sortConfig={sortConfig}
              onSort={handleSort}
              searchQuery={searchQuery}
            />
          )}

          {/* Math Constants */}
          {activeTab === 'math' && (
            <MathConstantsTable 
              onCopy={handleCopy}
              sortConfig={sortConfig}
              onSort={handleSort}
              searchQuery={searchQuery}
            />
          )}

          {/* Chemical Elements */}
          {activeTab === 'chemistry' && (
            <ChemicalElementsTable 
              sortConfig={sortConfig}
              onSort={handleSort}
              searchQuery={searchQuery}
            />
          )}

          {/* Unit Conversions */}
          {activeTab === 'units' && (
            <UnitConversionsTable 
              onCopy={handleCopy}
              sortConfig={sortConfig}
              onSort={handleSort}
              searchQuery={searchQuery}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ReferenceTables;
