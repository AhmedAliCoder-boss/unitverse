import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { setAll } from '../redux/slices/conversionSlice';
import { parseNaturalLanguageQuery, searchUnits } from '../utils/naturalLanguageSearch';
import { convertUnit, formatResult } from '../utils/conversionUtils';
import { toast } from 'react-toastify';
import { routeConfig } from '../routes';
import '../css/header.css';

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [displayCategories, setDisplayCategories] = useState(1);
  const [displayUnits, setDisplayUnits] = useState(1);
  const dropdownRef = useRef(null);
  const searchDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMoreDropdownOpen(false);
      }
    };

    if (moreDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [moreDropdownOpen]);

  useEffect(() => {
    const handleSearchDropdownClickOutside = (event) => {
      if (searchDropdownRef.current && !searchDropdownRef.current.contains(event.target)) {
        setShowSearchDropdown(false);
      }
    };

    if (showSearchDropdown) {
      document.addEventListener('mousedown', handleSearchDropdownClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleSearchDropdownClickOutside);
    };
  }, [showSearchDropdown]);

  useEffect(() => {
    const categoriesTarget = 42;
    const unitsTarget = 500;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setDisplayCategories(Math.max(1, Math.floor(progress * categoriesTarget)));
      setDisplayUnits(Math.max(1, Math.floor(progress * unitsTarget)));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayCategories(categoriesTarget);
        setDisplayUnits(unitsTarget);
      }
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const handleViewChange = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  };

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    if (!searchExpanded && value) {
      setSearchExpanded(true);
    }
    
    if (value.length > 0) {
      // Try to parse as natural language conversion
      const parsed = parseNaturalLanguageQuery(value);
      
      if (parsed) {
        // Calculate the conversion result
        try {
          const result = convertUnit(parsed.value, parsed.fromUnit, parsed.toUnit, parsed.category);
          const formattedResult = formatResult(result, parsed.toUnit, parsed.category);
          
          setSearchResults([{
            type: 'conversion',
            fromUnit: parsed.fromUnit,
            toUnit: parsed.toUnit,
            value: parsed.value,
            result: formattedResult,
            category: parsed.category
          }]);
          setShowSearchDropdown(true);
          return;
        } catch (error) {
          console.error('Conversion calculation error:', error);
          // Fall through to regular search if conversion fails
        }
      }
      
      // Search for units
      const unitResults = searchUnits(value);
      
      // Search for routes/calculators
      const routeResults = routeConfig
        .filter(route => 
          route.title?.toLowerCase().includes(value.toLowerCase()) ||
          route.description?.toLowerCase().includes(value.toLowerCase())
        )
        .map(route => ({
          type: 'route',
          title: route.title,
          path: route.path,
          description: route.description
        }));
      
      setSearchResults([...unitResults, ...routeResults]);
      setShowSearchDropdown(true);
    } else {
      setSearchResults([]);
      setShowSearchDropdown(false);
    }
  };

  const toggleSearch = () => {
    setSearchExpanded(!searchExpanded);
    if (searchExpanded) {
      setSearchQuery('');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // Try to parse as natural language conversion (e.g., "guz to feet")
    const parsed = parseNaturalLanguageQuery(searchQuery);
    
    if (parsed) {
      // Set the conversion in Redux and navigate to converter
      dispatch(setAll(parsed));
      navigate('/converter');
      toast.success(`Converting ${parsed.fromUnit} to ${parsed.toUnit}`);
      setSearchQuery('');
      setSearchExpanded(false);
      setShowSearchDropdown(false);
      return;
    }
    
    // If not a conversion, check if it's a single unit
    const unitResults = searchUnits(searchQuery);
    if (unitResults.length > 0) {
      const firstUnit = unitResults[0];
      const unitKeys = Object.keys(firstUnit.categoryData.units);
      const toUnit = unitKeys.find(key => key !== firstUnit.unitKey) || unitKeys[0];
      
      dispatch(setAll({
        category: firstUnit.category,
        fromUnit: firstUnit.unitKey,
        toUnit: toUnit,
        value: '1'
      }));
      navigate('/converter');
      toast.success(`Converting ${firstUnit.unitData.name}`);
      setSearchQuery('');
      setSearchExpanded(false);
      setShowSearchDropdown(false);
      return;
    }
    
    // Fallback to regular search (navigate to home)
    navigate('/');
    toast.info('Try format like "guz to feet" for conversions');
    setSearchQuery('');
    setSearchExpanded(false);
    setShowSearchDropdown(false);
  };

  const handleSearchResultClick = (result) => {
    if (result.type === 'route') {
      navigate(result.path);
    } else if (result.category && result.unitKey) {
      // It's a unit result - navigate to converter and set the category
      // Get the first unit from the category as fromUnit
      const unitKeys = Object.keys(result.categoryData.units);
      const fromUnit = result.unitKey;
      const toUnit = unitKeys.find(key => key !== result.unitKey) || unitKeys[0];
      
      dispatch(setAll({
        category: result.category,
        fromUnit: fromUnit,
        toUnit: toUnit,
        value: '1'
      }));
      navigate('/converter');
      toast.success(`Converting ${result.unitData.name}`);
    }
    
    setSearchQuery('');
    setSearchExpanded(false);
    setShowSearchDropdown(false);
  };

  return (
    <header className="app-header mt-4" role="banner">
      <div className="header-container">
        
        {/* Logo */}
        <div>
          <button
            type="button"
            onClick={() => handleViewChange('/')}
            className="logo text-left"
            aria-label="Go to Home"
          >
            <img src="/images/unitverse logo.png" alt="UnitVerse Logo" />
            <div className="logo-text">
              <span className="logo-title">UnitVerse</span>
              <span className="logo-tagline">Where units meet simplicity.</span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav role="navigation" aria-label="Main navigation">
          <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`} role="menubar">
            <li role="none">
              <button
                role="menuitem"
                className={location.pathname === '/' ? 'active' : ''}
                onClick={() => handleViewChange('/')}
                aria-current={location.pathname === '/' ? 'page' : undefined}
                aria-label="Go to Home page"
              >
                Home
              </button>
            </li>
            <li role="none">
              <button
                role="menuitem"
                className={location.pathname === '/converter' ? 'active' : ''}
                onClick={() => handleViewChange('/converter')}
                aria-current={location.pathname === '/converter' ? 'page' : undefined}
                aria-label="Go to Unit Converter"
              >
                Converter
              </button>
            </li>

            <li role="none">
              <button
                role="menuitem"
                className={location.pathname === '/history' ? 'active' : ''}
                onClick={() => handleViewChange('/history')}
                aria-current={location.pathname === '/history' ? 'page' : undefined}
                aria-label="Go to Conversion History"
              >
                History
              </button>
            </li>

            <li role="none">
              <button
                role="menuitem"
                className={location.pathname === '/favorites' ? 'active' : ''}
                onClick={() => handleViewChange('/favorites')}
                aria-current={location.pathname === '/favorites' ? 'page' : undefined}
                aria-label="Go to Favorites"
              >
                Favorites
              </button>
            </li>

            <li role="none">
              <button
                role="menuitem"
                className={location.pathname === '/calculator' ? 'active' : ''}
                onClick={() => handleViewChange('/calculator')}
                aria-current={location.pathname === '/calculator' ? 'page' : undefined}
                aria-label="Go to Scientific Calculator"
              >
                Calculator
              </button>
            </li>

            {/* More Dropdown */}
            <li className="nav-dropdown-container" ref={dropdownRef} role="none">
              <button 
                role="menuitem"
                aria-haspopup="true"
                aria-expanded={moreDropdownOpen}
                className={`more-dropdown-btn ${moreDropdownOpen ? 'active' : ''}`}
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                aria-label="More tools and calculators"
              >
                More
                <svg xmlns="http://www.w3.org/2000/svg" className="dropdown-arrow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div 
                className={`dropdown-menu ${moreDropdownOpen ? 'active' : ''}`}
                role="menu"
                aria-label="Additional tools and calculators"
              >
                <div className="dropdown-sections-container">
                  <div className="dropdown-section">
                  <h3 className="dropdown-category">Calculators</h3>
                  <div className="dropdown-grid" role="group" aria-label="Calculators">
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/percentage' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/percentage')}
                      aria-label="Go to Percentage Calculator"
                    >
                      Percentage
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/bmi' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/bmi')}
                      aria-label="Go to BMI Calculator"
                    >
                      BMI
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/fraction' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/fraction')}
                      aria-label="Go to Fraction Calculator"
                    >
                      Fraction
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/average' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/average')}
                      aria-label="Go to Average Calculator"
                    >
                      Average
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/grade' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/grade')}
                      aria-label="Go to Grade Calculator"
                    >
                      Grade
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/gpa' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/gpa')}
                      aria-label="Go to GPA Calculator"
                    >
                      GPA
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/mortgage' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/mortgage')}
                      aria-label="Go to Mortgage Calculator"
                    >
                      Mortgage
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/compound' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/compound')}
                      aria-label="Go to Compound Interest Calculator"
                    >
                      Compound Interest
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/age' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/age')}
                      aria-label="Go to Age Calculator"
                    >
                      Age
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/date' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/date')}
                      aria-label="Go to Date Calculator"
                    >
                      Date
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/timecalc' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/timecalc')}
                      aria-label="Go to Time Calculator"
                    >
                      Time
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/speed' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/speed')}
                      aria-label="Go to Speed Calculator"
                    >
                      Speed
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/fuel' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/fuel')}
                      aria-label="Go to Fuel Calculator"
                    >
                      Fuel
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/loan' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/loan')}
                      aria-label="Go to Loan Calculator"
                    >
                      Loan
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/investment' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/investment')}
                      aria-label="Go to Investment Calculator"
                    >
                      Investment
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/savings' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/savings')}
                      aria-label="Go to Savings Calculator"
                    >
                      Savings
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/discount' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/discount')}
                      aria-label="Go to Discount Calculator"
                    >
                      Discount
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/tip' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/tip')}
                      aria-label="Go to Tip Calculator"
                    >
                      Tip
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/area' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/area')}
                      aria-label="Go to Area Calculator"
                    >
                      Area
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/volume' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/volume')}
                      aria-label="Go to Volume Calculator"
                    >
                      Volume
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/perimeter' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/perimeter')}
                      aria-label="Go to Perimeter Calculator"
                    >
                      Perimeter
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/ratio' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/ratio')}
                      aria-label="Go to Ratio Calculator"
                    >
                      Ratio
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/percentagechange' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/percentagechange')}
                      aria-label="Go to Percentage Change Calculator"
                    >
                      % Change
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/markup' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/markup')}
                      aria-label="Go to Markup Calculator"
                    >
                      Markup
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/margin' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/margin')}
                      aria-label="Go to Margin Calculator"
                    >
                      Margin
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/breakeven' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/breakeven')}
                      aria-label="Go to Breakeven Calculator"
                    >
                      Breakeven
                    </button>
                  </div>
                </div>
                <div className="dropdown-section">
                  <h3 className="dropdown-category">Tools</h3>
                  <div className="dropdown-grid" role="group" aria-label="Tools">
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/reference' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/reference')}
                      aria-label="Go to Conversion Charts"
                    >
                      Conversion Charts
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/notepad' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/notepad')}
                      aria-label="Go to Online Notepad"
                    >
                      Notepad
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/stopwatch' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/stopwatch')}
                      aria-label="Go to Stopwatch"
                    >
                      Stopwatch
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/timer' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/timer')}
                      aria-label="Go to Timer"
                    >
                      Timer
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/countdown' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/countdown')}
                      aria-label="Go to Countdown"
                    >
                      Countdown
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/worldclock' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/worldclock')}
                      aria-label="Go to World Clock"
                    >
                      World Clock
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/temperature' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/temperature')}
                      aria-label="Go to Temperature Converter"
                    >
                      Temperature
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/password' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/password')}
                      aria-label="Go to Password Generator"
                    >
                      Password
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/qrcode' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/qrcode')}
                      aria-label="Go to QR Code Generator"
                    >
                      QR Code
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/colorpicker' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/colorpicker')}
                      aria-label="Go to Color Picker"
                    >
                      Color Picker
                    </button>
                  </div>
                </div>
                <div className="dropdown-section">
                  <h3 className="dropdown-category">Info</h3>
                  <div className="dropdown-grid" role="group" aria-label="Information">
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/privacy' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/privacy')}
                      aria-label="Go to Privacy Policy"
                    >
                      Privacy Policy
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/terms' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/terms')}
                      aria-label="Go to Terms of Service"
                    >
                      Terms of Service
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/contact' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/contact')}
                      aria-label="Go to Contact page"
                    >
                      Contact
                    </button>
                    <button 
                      role="menuitem"
                      className={`dropdown-grid-btn ${location.pathname === '/dev' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/dev')}
                      aria-label="Go to Developer Information"
                    >
                      Developer Info
                    </button>
                  </div>
                </div>
              </div>
              </div>
            </li>
          </ul>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          <div className="search-container" ref={searchDropdownRef}>
            <form onSubmit={handleSearchSubmit} className="search-form">
              <input 
                type="text" 
                id="header-search"
                className={searchExpanded ? 'expanded' : ''}
                placeholder="Try 'guz to feet'..."
                value={searchQuery}
                onChange={handleSearchInputChange}
                onBlur={() => !searchQuery && setSearchExpanded(false)}
                aria-label="Search units and calculators"
                aria-expanded={searchExpanded}
                aria-controls="search-dropdown"
              />
            </form>
            
            {/* Search Results Dropdown */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div 
                id="search-dropdown"
                className="search-dropdown"
                role="listbox"
                aria-label="Search results"
              >
                {/* Conversion Result */}
                {searchResults.filter(r => r.type === 'conversion').map((result, index) => (
                  <div key={`conversion-${index}`} className="search-dropdown-section">
                    <div className="conversion-result">
                      <div className="conversion-result-header">
                        <span className="conversion-result-value">{result.value} {result.fromUnit}</span>
                        <span className="conversion-result-equals">=</span>
                        <span className="conversion-result-result">{result.result} {result.toUnit}</span>
                      </div>
                      <button
                        className="conversion-result-action"
                        onClick={() => {
                          dispatch(setAll({
                            category: result.category,
                            fromUnit: result.fromUnit,
                            toUnit: result.toUnit,
                            value: result.value
                          }));
                          navigate('/converter');
                          setSearchQuery('');
                          setSearchExpanded(false);
                          setShowSearchDropdown(false);
                        }}
                      >
                        Calculate more
                      </button>
                    </div>
                  </div>
                ))}
                
                {/* Units Section */}
                {searchResults.filter(r => r.unitData && r.categoryData).length > 0 && (
                  <div className="search-dropdown-section">
                    <h4 className="search-dropdown-header">Units</h4>
                    {searchResults
                      .filter(r => r.unitData && r.categoryData)
                      .slice(0, 5)
                      .map((result, index) => (
                        <button
                          key={`unit-${index}`}
                          className="search-dropdown-item"
                          onClick={() => handleSearchResultClick(result)}
                          role="option"
                        >
                          <div className="search-dropdown-item-content">
                            <span className="search-dropdown-item-name">{result.unitData.name}</span>
                            <span className="search-dropdown-item-category">{result.categoryData.name}</span>
                          </div>
                        </button>
                      ))}
                  </div>
                )}
                
                {/* Calculators Section */}
                {searchResults.filter(r => r.type === 'route').length > 0 && (
                  <div className="search-dropdown-section">
                    <h4 className="search-dropdown-header">Calculators</h4>
                    {searchResults
                      .filter(r => r.type === 'route')
                      .slice(0, 5)
                      .map((result, index) => (
                        <button
                          key={`route-${index}`}
                          className="search-dropdown-item"
                          onClick={() => handleSearchResultClick(result)}
                          role="option"
                        >
                          <div className="search-dropdown-item-content">
                            <span className="search-dropdown-item-name">{result.title}</span>
                            <span className="search-dropdown-item-description">{result.description}</span>
                          </div>
                        </button>
                      ))}
                  </div>
                )}
              </div>
            )}
            
            <button 
              className="search-btn" 
              onClick={toggleSearch}
              aria-label="Toggle search"
              aria-expanded={searchExpanded}
              aria-controls="header-search"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="text-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          <div
            className="info-badge info-badge-blue"
            role="status"
            aria-label={`${displayCategories}+ calculator categories available`}
          >
            {displayCategories} + Categories
          </div>
          <div
            className="info-badge info-badge-purple"
            role="status"
            aria-label={`${displayUnits}+ unit conversions available`}
          >
            {displayUnits} + Units
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
          aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="nav-overlay active"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}

export default Header;
