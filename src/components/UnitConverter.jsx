import { useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { unitCategories, convertUnit, formatResult } from '../utils/conversionUtils';
import { convertCurrency } from '../services/unirateService';
import {
  setCategory,
  setValue,
  setFromUnit,
  setToUnit,
  setResult,
  swapUnits,
  resetConversion,
} from '../redux/slices/conversionSlice';
import { addToHistory } from '../redux/slices/historySlice';
import { addToFavorites, removeFromFavorites } from '../redux/slices/favoritesSlice';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function UnitConverter() {
  const dispatch = useDispatch();
  const { category, value, fromUnit, toUnit, result } = useSelector(
    (state) => state.conversion
  );
  const { items: favorites } = useSelector((state) => state.favorites);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categorySearch, setCategorySearch] = useState('');
  const [fromUnitSearch, setFromUnitSearch] = useState('');
  const [toUnitSearch, setToUnitSearch] = useState('');
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [fromUnitDropdownOpen, setFromUnitDropdownOpen] = useState(false);
  const [toUnitDropdownOpen, setToUnitDropdownOpen] = useState(false);

  const currentUnits = unitCategories[category]?.units || {};

  // Reset units when category changes
  useEffect(() => {
    const units = Object.keys(unitCategories[category].units);
    dispatch(setFromUnit(units[0]));
    dispatch(setToUnit(units[1]));
    dispatch(setValue('1'));
    dispatch(setResult(''));
    setError(null);
  }, [category, dispatch]);

  // Perform conversion when inputs change
  useEffect(() => {
    const performConversion = async () => {
      if (value === '') {
        dispatch(setResult(''));
        setError(null);
        return;
      }

      // Check if units are valid for current category
      const validUnits = Object.keys(currentUnits);
      if (!validUnits.includes(fromUnit) || !validUnits.includes(toUnit)) {
        setError('Invalid units for current category');
        dispatch(setResult(''));
        return;
      }

      setLoading(true);
      setError(null);

      try {
        let converted;
        
        // Use UniRate API for currency conversion
        if (category === 'currency') {
          const data = await convertCurrency(value, fromUnit, toUnit);
          converted = data.result || data.amount;
        } else {
          // Use standard conversion for other categories
          converted = convertUnit(value, fromUnit, toUnit, category);
        }
        
        const formattedResult = formatResult(converted);
        dispatch(setResult(formattedResult));
        
        // Automatically save to history on successful conversion
        dispatch(
          addToHistory({
            category,
            value,
            fromUnit,
            toUnit,
            result: formattedResult,
          })
        );
      } catch (err) {
        console.error('Conversion error:', err);
        setError('Failed to convert. Please try again.');
        dispatch(setResult(''));
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      performConversion();
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [value, fromUnit, toUnit, category, dispatch, currentUnits]);

  const handleSwap = () => {
    dispatch(swapUnits());
  };

  // Check if current conversion is in favorites
  const isFavorite = favorites.some(
    (item) =>
      item.category === category &&
      item.fromUnit === fromUnit &&
      item.toUnit === toUnit &&
      item.value === value
  );

  const handleToggleFavorite = () => {
    if (isFavorite) {
      // Find the favorite item and remove it
      const favoriteItem = favorites.find(
        (item) =>
          item.category === category &&
          item.fromUnit === fromUnit &&
          item.toUnit === toUnit &&
          item.value === value
      );
      if (favoriteItem) {
        dispatch(removeFromFavorites(favoriteItem.id));
        toast.success('Removed from favorites');
      }
    } else {
      // Add to favorites
      dispatch(
        addToFavorites({
          category,
          value,
          fromUnit,
          toUnit,
          result,
        })
      );
      toast.success('Added to favorites');
    }
  };

  // Ensure fromUnit and toUnit are valid for current category
  const validUnits = Object.keys(currentUnits);
  const isValidFromUnit = validUnits.includes(fromUnit);
  const isValidToUnit = validUnits.includes(toUnit);
  
  useEffect(() => {
    if (!isValidFromUnit && validUnits.length > 0) {
      dispatch(setFromUnit(validUnits[0]));
    }
    if (!isValidToUnit && validUnits.length > 1) {
      dispatch(setToUnit(validUnits[1]));
    } else if (!isValidToUnit && validUnits.length === 1) {
      dispatch(setToUnit(validUnits[0]));
    }
  }, [category, isValidFromUnit, isValidToUnit, validUnits, dispatch]);

  const SearchableDropdown = ({
    label,
    value,
    onChange,
    options,
    searchQuery,
    setSearchQuery,
    dropdownOpen,
    setDropdownOpen,
    displayValue,
    isCurrency,
  }) => {
    const searchInputRef = useRef(null);
    const dropdownRef = useRef(null);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    useEffect(() => {
      if (dropdownOpen && searchInputRef.current) {
        searchInputRef.current.focus();
      }
    }, [dropdownOpen]);

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setDropdownOpen(false);
          setSearchQuery('');
        }
      };

      if (dropdownOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [dropdownOpen, setDropdownOpen, setSearchQuery]);

    useEffect(() => {
      const handleKeyDown = (event) => {
        if (!dropdownOpen) return;

        const filteredOptions = Object.entries(options).filter(([key, option]) => {
          const searchLower = searchQuery.toLowerCase();
          const nameMatch = option.name.toLowerCase().includes(searchLower);
          const codeMatch = isCurrency && option.code && option.code.toLowerCase().includes(searchLower);
          return nameMatch || codeMatch;
        });

        switch (event.key) {
          case 'ArrowDown':
            event.preventDefault();
            setHighlightedIndex((prev) =>
              prev < filteredOptions.length - 1 ? prev + 1 : prev
            );
            break;
          case 'ArrowUp':
            event.preventDefault();
            setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
            break;
          case 'Enter':
            event.preventDefault();
            if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
              const [key] = filteredOptions[highlightedIndex];
              onChange(key);
              setDropdownOpen(false);
              setSearchQuery('');
              setHighlightedIndex(-1);
            }
            break;
          case 'Escape':
            event.preventDefault();
            setDropdownOpen(false);
            setSearchQuery('');
            setHighlightedIndex(-1);
            break;
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, [dropdownOpen, searchQuery, options, highlightedIndex, onChange, setDropdownOpen, setSearchQuery, isCurrency]);

    useEffect(() => {
      setHighlightedIndex(-1);
    }, [searchQuery]);

    const filteredOptions = Object.entries(options).filter(([key, option]) => {
      const searchLower = searchQuery.toLowerCase();
      const nameMatch = option.name.toLowerCase().includes(searchLower);
      const codeMatch = isCurrency && key.toLowerCase().includes(searchLower);
      return nameMatch || codeMatch;
    });

    return (
      <div className="relative" ref={dropdownRef}>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-900 dark:text-white text-left flex justify-between items-center"
          >
            <span>{displayValue || 'Select...'}</span>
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
            <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-auto">
              <div className="p-2 border-b border-gray-200 dark:border-gray-600">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
              <div className="max-h-48 overflow-auto">
                {filteredOptions.length === 0 ? (
                  <div className="px-4 py-3 text-gray-500 dark:text-gray-400 text-center">
                    No results found
                  </div>
                ) : (
                  filteredOptions.map(([key, option], index) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        onChange(key);
                        setDropdownOpen(false);
                        setSearchQuery('');
                        setHighlightedIndex(-1);
                      }}
                      className={`w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors ${
                        value === key
                          ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                          : highlightedIndex === index
                          ? 'bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white'
                          : 'text-gray-900 dark:text-white'
                      }`}
                    >
                      {option.name}
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-lg sm:max-w-xl md:max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Unit Converter
          </h1>

          {/* Category Selector */}
          <SearchableDropdown
            label="Category"
            value={category}
            onChange={(key) => dispatch(setCategory(key))}
            options={unitCategories}
            searchQuery={categorySearch}
            setSearchQuery={setCategorySearch}
            dropdownOpen={categoryDropdownOpen}
            setDropdownOpen={setCategoryDropdownOpen}
            displayValue={unitCategories[category]?.name}
          />

          {/* Input Value */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Value
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => dispatch(setValue(e.target.value))}
              placeholder="Enter value to convert"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          {/* From Unit */}
          <div className="mb-4">
            <SearchableDropdown
              label="From"
              value={fromUnit}
              onChange={(key) => dispatch(setFromUnit(key))}
              options={currentUnits}
              searchQuery={fromUnitSearch}
              setSearchQuery={setFromUnitSearch}
              dropdownOpen={fromUnitDropdownOpen}
              setDropdownOpen={setFromUnitDropdownOpen}
              displayValue={
                category === 'currency' && currentUnits[fromUnit]?.symbol
                  ? `${currentUnits[fromUnit].symbol} ${currentUnits[fromUnit]?.name || fromUnit}`
                  : currentUnits[fromUnit]?.name || fromUnit
              }
              isCurrency={category === 'currency'}
            />
          </div>

          {/* Swap Button */}
          <div className="flex justify-center my-4">
            <button
              onClick={handleSwap}
              className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full hover:from-blue-600 hover:to-purple-600 transition-all transform hover:scale-110 shadow-lg"
              aria-label="Swap units"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </button>
          </div>

          {/* To Unit */}
          <div className="mb-6">
            <SearchableDropdown
              label="To"
              value={toUnit}
              onChange={(key) => dispatch(setToUnit(key))}
              options={currentUnits}
              searchQuery={toUnitSearch}
              setSearchQuery={setToUnitSearch}
              dropdownOpen={toUnitDropdownOpen}
              setDropdownOpen={setToUnitDropdownOpen}
              displayValue={
                category === 'currency' && currentUnits[toUnit]?.symbol
                  ? `${currentUnits[toUnit].symbol} ${currentUnits[toUnit]?.name || toUnit}`
                  : currentUnits[toUnit]?.name || toUnit
              }
              isCurrency={category === 'currency'}
            />
          </div>

          {/* Result */}
          <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl border-2 border-blue-200 dark:border-blue-800">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Result
            </label>
            <div className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {loading ? (
                <span className="text-gray-400 text-xl">Converting...</span>
              ) : error ? (
                <span className="text-red-500 text-xl">{error}</span>
              ) : result !== '' ? (
                <div className="flex items-center justify-center gap-3">
                  <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {result}
                  </span>
                  <span className="text-xl text-gray-600">{currentUnits[toUnit]?.name || toUnit}</span>
                  <button
                    onClick={handleToggleFavorite}
                    className="ml-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-full transition-colors"
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                  >
                    {isFavorite ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 transition-colors" fill="currentColor" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 hover:text-red-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    )}
                  </button>
                </div>
              ) : (
                <span className="text-gray-400 text-xl">Enter a value to see the result</span>
              )}
            </div>
          </div>

          {/* Conversion Formula Display */}
          {result !== '' && currentUnits[fromUnit] && currentUnits[toUnit] && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg text-sm text-gray-600 dark:text-gray-300 text-center">
              <span className="font-medium">{value} {currentUnits[fromUnit]?.name || fromUnit}</span>
              {' = '}
              <span className="font-medium">{result} {currentUnits[toUnit]?.name || toUnit}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 dark:text-gray-400 mt-6 text-sm">
          Supports 42+ categories with 500+ unit conversions
        </p>
      </div>
    </div>
  );
}

export default UnitConverter;
