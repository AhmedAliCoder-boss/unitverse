import { useSelector, useDispatch } from 'react-redux';
import { setCurrentView } from '../redux/slices/uiSlice';
import { toggleTheme } from '../redux/slices/themeSlice';
import { useState, useEffect, useRef } from 'react';
import '../css/header.css';
import ThemeButton from './themebutton';

function Header() {
  const dispatch = useDispatch();
  const { currentView } = useSelector((state) => state.ui);
  const { theme } = useSelector((state) => state.theme);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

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

  const viewTitles = {
    home: 'Home',
    converter: 'Unit Converter',
    history: 'Conversion History',
    favorites: 'Favorite Conversions',
    calculator: 'Scientific Calculator',
    percentage: 'Percentage Calculator',
    bmi: 'BMI Calculator',
    reference: 'Conversion Charts',
    fraction: 'Fraction Calculator',
    average: 'Average Calculator',
    grade: 'Grade Calculator',
    gpa: 'GPA Calculator',
    mortgage: 'Mortgage Calculator',
    compound: 'Compound Interest Calculator',
    notepad: 'Online Notepad',
    age: 'Age Calculator',
    date: 'Date Calculator',
    timecalc: 'Time Calculator',
    speed: 'Speed Calculator',
    fuel: 'Fuel Calculator',
    loan: 'Loan Calculator',
    investment: 'Investment Calculator',
    savings: 'Savings Calculator',
    discount: 'Discount Calculator',
    tip: 'Tip Calculator',
    area: 'Area Calculator',
    volume: 'Volume Calculator',
    perimeter: 'Perimeter Calculator',
    ratio: 'Ratio Calculator',
    percentagechange: 'Percentage Change Calculator',
    markup: 'Markup Calculator',
    margin: 'Margin Calculator',
    breakeven: 'Breakeven Calculator',
    stopwatch: 'Stopwatch',
    timer: 'Timer',
    countdown: 'Countdown',
    worldclock: 'World Clock',
    temperature: 'Temperature Converter',
    password: 'Password Generator',
    qrcode: 'QR Code Generator',
    colorpicker: 'Color Picker',
  };

  const handleViewChange = (view) => {
    dispatch(setCurrentView(view));
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  };

  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value);
    if (!searchExpanded && e.target.value) {
      setSearchExpanded(true);
    }
  };

  const toggleSearch = () => {
    setSearchExpanded(!searchExpanded);
    if (searchExpanded) {
      setSearchQuery('');
    }
  };

  return (
    <header className="app-header">
      <div className="header-container">
        
        {/* Logo */}
        <div>
          <div className="logo">
            <img src="/unitverse logo.png" alt="UnitVerse Logo" />
            <div className="logo-text">
              <span className="logo-title">UnitVerse</span>
              <span className="logo-tagline">Where units meet simplicity.</span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav>
          <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <li>
              <button 
                className={currentView === 'home' ? 'active' : ''}
                onClick={() => handleViewChange('home')}
              >
                Home
              </button>
            </li>
            <li>
              <button 
                className={currentView === 'converter' ? 'active' : ''}
                onClick={() => handleViewChange('converter')}
              >
                Converter
              </button>
            </li>
            
            <li>
              <button 
                className={currentView === 'history' ? 'active' : ''}
                onClick={() => handleViewChange('history')}
              >
                History
              </button>
            </li>

            <li>
              <button 
                className={currentView === 'favorites' ? 'active' : ''}
                onClick={() => handleViewChange('favorites')}
              >
                Favorites
              </button>
            </li>

            <li>
              <button 
                className={currentView === 'calculator' ? 'active' : ''}
                onClick={() => handleViewChange('calculator')}
              >
                Calculator
              </button>
            </li>

            {/* More Dropdown */}
            <li className="nav-dropdown-container" ref={dropdownRef}>
              <button 
                className={`more-dropdown-btn ${moreDropdownOpen ? 'active' : ''}`}
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
              >
                More
                <svg xmlns="http://www.w3.org/2000/svg" className="dropdown-arrow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div className={`dropdown-menu ${moreDropdownOpen ? 'active' : ''}`}>
                <div className="dropdown-section">
                  <h3 className="dropdown-category">Calculators</h3>
                  <div className="dropdown-grid">
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'percentage' ? 'active' : ''}`}
                      onClick={() => handleViewChange('percentage')}
                    >
                      Percentage
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'bmi' ? 'active' : ''}`}
                      onClick={() => handleViewChange('bmi')}
                    >
                      BMI
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'fraction' ? 'active' : ''}`}
                      onClick={() => handleViewChange('fraction')}
                    >
                      Fraction
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'average' ? 'active' : ''}`}
                      onClick={() => handleViewChange('average')}
                    >
                      Average
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'grade' ? 'active' : ''}`}
                      onClick={() => handleViewChange('grade')}
                    >
                      Grade
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'gpa' ? 'active' : ''}`}
                      onClick={() => handleViewChange('gpa')}
                    >
                      GPA
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'mortgage' ? 'active' : ''}`}
                      onClick={() => handleViewChange('mortgage')}
                    >
                      Mortgage
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'compound' ? 'active' : ''}`}
                      onClick={() => handleViewChange('compound')}
                    >
                      Compound Interest
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'age' ? 'active' : ''}`}
                      onClick={() => handleViewChange('age')}
                    >
                      Age
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'date' ? 'active' : ''}`}
                      onClick={() => handleViewChange('date')}
                    >
                      Date
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'timecalc' ? 'active' : ''}`}
                      onClick={() => handleViewChange('timecalc')}
                    >
                      Time
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'speed' ? 'active' : ''}`}
                      onClick={() => handleViewChange('speed')}
                    >
                      Speed
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'fuel' ? 'active' : ''}`}
                      onClick={() => handleViewChange('fuel')}
                    >
                      Fuel
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'loan' ? 'active' : ''}`}
                      onClick={() => handleViewChange('loan')}
                    >
                      Loan
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'investment' ? 'active' : ''}`}
                      onClick={() => handleViewChange('investment')}
                    >
                      Investment
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'savings' ? 'active' : ''}`}
                      onClick={() => handleViewChange('savings')}
                    >
                      Savings
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'discount' ? 'active' : ''}`}
                      onClick={() => handleViewChange('discount')}
                    >
                      Discount
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'tip' ? 'active' : ''}`}
                      onClick={() => handleViewChange('tip')}
                    >
                      Tip
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'area' ? 'active' : ''}`}
                      onClick={() => handleViewChange('area')}
                    >
                      Area
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'volume' ? 'active' : ''}`}
                      onClick={() => handleViewChange('volume')}
                    >
                      Volume
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'perimeter' ? 'active' : ''}`}
                      onClick={() => handleViewChange('perimeter')}
                    >
                      Perimeter
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'ratio' ? 'active' : ''}`}
                      onClick={() => handleViewChange('ratio')}
                    >
                      Ratio
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'percentagechange' ? 'active' : ''}`}
                      onClick={() => handleViewChange('percentagechange')}
                    >
                      % Change
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'markup' ? 'active' : ''}`}
                      onClick={() => handleViewChange('markup')}
                    >
                      Markup
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'margin' ? 'active' : ''}`}
                      onClick={() => handleViewChange('margin')}
                    >
                      Margin
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'breakeven' ? 'active' : ''}`}
                      onClick={() => handleViewChange('breakeven')}
                    >
                      Breakeven
                    </button>
                  </div>
                </div>
                <div className="dropdown-section">
                  <h3 className="dropdown-category">Tools</h3>
                  <div className="dropdown-grid">
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'reference' ? 'active' : ''}`}
                      onClick={() => handleViewChange('reference')}
                    >
                      Conversion Charts
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'notepad' ? 'active' : ''}`}
                      onClick={() => handleViewChange('notepad')}
                    >
                      Notepad
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'stopwatch' ? 'active' : ''}`}
                      onClick={() => handleViewChange('stopwatch')}
                    >
                      Stopwatch
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'timer' ? 'active' : ''}`}
                      onClick={() => handleViewChange('timer')}
                    >
                      Timer
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'countdown' ? 'active' : ''}`}
                      onClick={() => handleViewChange('countdown')}
                    >
                      Countdown
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'worldclock' ? 'active' : ''}`}
                      onClick={() => handleViewChange('worldclock')}
                    >
                      World Clock
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'temperature' ? 'active' : ''}`}
                      onClick={() => handleViewChange('temperature')}
                    >
                      Temperature
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'password' ? 'active' : ''}`}
                      onClick={() => handleViewChange('password')}
                    >
                      Password
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'qrcode' ? 'active' : ''}`}
                      onClick={() => handleViewChange('qrcode')}
                    >
                      QR Code
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${currentView === 'colorpicker' ? 'active' : ''}`}
                      onClick={() => handleViewChange('colorpicker')}
                    >
                      Color Picker
                    </button>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </nav>

        {/* Header Actions */}
        <div className="header-actions">
          <div className="search-container">
            <input 
              type="text" 
              id="header-search"
              className={searchExpanded ? 'expanded' : ''}
              placeholder="Search units..."
              value={searchQuery}
              onChange={handleSearchInputChange}
              onBlur={() => !searchQuery && setSearchExpanded(false)}
            />
            <button className="search-btn" onClick={toggleSearch}>
              <svg xmlns="http://www.w3.org/2000/svg" className="text-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
          
          <ThemeButton />

          <div className="info-badge info-badge-blue">
            42+ Categories
          </div>
          <div className="info-badge info-badge-purple">
            500+ Units
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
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
        />
      )}
    </header>
  );
}

export default Header;
