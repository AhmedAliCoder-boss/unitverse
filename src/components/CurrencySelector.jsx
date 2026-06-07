import { useEffect, useMemo, useRef, useState } from 'react';
import { currencyOptions, getCurrencySymbol } from '../utils/currencyUtils';

function CurrencySelector({ label, value, onChange }) {
  const [search, setSearch] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const filteredOptions = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return currencyOptions;
    return currencyOptions.filter(({ code, name }) =>
      code.toLowerCase().includes(query) || name.toLowerCase().includes(query)
    );
  }, [search]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownOpen]);

  useEffect(() => {
    if (dropdownOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [dropdownOpen]);

  const selectedCurrency = currencyOptions.find((option) => option.code === value);

  return (
    <div className="relative mb-4" ref={containerRef}>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setDropdownOpen((prev) => !prev)}
        className="w-full px-4 py-3 border border-gray-600 rounded-lg bg-gray-700 text-left text-white flex items-center justify-between focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
      >
        <span>
          {selectedCurrency
            ? `${selectedCurrency.code} · ${selectedCurrency.name}`
            : 'Select currency...'}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-5 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {dropdownOpen && (
        <div className="absolute z-20 w-full mt-2 bg-gray-800 border border-gray-600 rounded-lg shadow-xl">
          <div className="p-3 border-b border-gray-700">
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search currency code or name"
              className="w-full px-3 py-2 rounded-lg border border-gray-600 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="max-h-72 overflow-auto">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-400">No currencies found</div>
            ) : (
              filteredOptions.map((currency) => (
                <button
                  key={currency.code}
                  type="button"
                  onClick={() => {
                    onChange(currency.code);
                    setDropdownOpen(false);
                    setSearch('');
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-gray-700 transition-colors text-white flex items-center justify-between"
                >
                  <span>{currency.code} · {currency.name}</span>
                  <span className="text-gray-400">{getCurrencySymbol(currency.code)}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CurrencySelector;
