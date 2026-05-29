import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import '../css/header.css';

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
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

  const handleViewChange = (path) => {
    navigate(path);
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
    <header className="app-header mt-4">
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
                className={location.pathname === '/' ? 'active' : ''}
                onClick={() => handleViewChange('/')}
              >
                Home
              </button>
            </li>
            <li>
              <button
                className={location.pathname === '/converter' ? 'active' : ''}
                onClick={() => handleViewChange('/converter')}
              >
                Converter
              </button>
            </li>

            <li>
              <button
                className={location.pathname === '/history' ? 'active' : ''}
                onClick={() => handleViewChange('/history')}
              >
                History
              </button>
            </li>

            <li>
              <button
                className={location.pathname === '/favorites' ? 'active' : ''}
                onClick={() => handleViewChange('/favorites')}
              >
                Favorites
              </button>
            </li>

            <li>
              <button
                className={location.pathname === '/calculator' ? 'active' : ''}
                onClick={() => handleViewChange('/calculator')}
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
                <div className="dropdown-sections-container">
                  <div className="dropdown-section">
                    <h3 className="dropdown-category">Calculators</h3>
                    <div className="dropdown-grid">
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/percentage' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/percentage')}
                    >
                      Percentage
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/bmi' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/bmi')}
                    >
                      BMI
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/fraction' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/fraction')}
                    >
                      Fraction
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/average' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/average')}
                    >
                      Average
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/grade' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/grade')}
                    >
                      Grade
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/gpa' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/gpa')}
                    >
                      GPA
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/mortgage' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/mortgage')}
                    >
                      Mortgage
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/compound' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/compound')}
                    >
                      Compound Interest
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/age' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/age')}
                    >
                      Age
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/date' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/date')}
                    >
                      Date
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/timecalc' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/timecalc')}
                    >
                      Time
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/speed' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/speed')}
                    >
                      Speed
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/fuel' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/fuel')}
                    >
                      Fuel
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/loan' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/loan')}
                    >
                      Loan
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/investment' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/investment')}
                    >
                      Investment
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/savings' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/savings')}
                    >
                      Savings
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/discount' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/discount')}
                    >
                      Discount
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/tip' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/tip')}
                    >
                      Tip
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/area' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/area')}
                    >
                      Area
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/volume' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/volume')}
                    >
                      Volume
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/perimeter' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/perimeter')}
                    >
                      Perimeter
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/ratio' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/ratio')}
                    >
                      Ratio
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/percentagechange' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/percentagechange')}
                    >
                      % Change
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/markup' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/markup')}
                    >
                      Markup
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/margin' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/margin')}
                    >
                      Margin
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/breakeven' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/breakeven')}
                    >
                      Breakeven
                    </button>
                  </div>
                </div>
                <div className="dropdown-section">
                  <h3 className="dropdown-category">Tools</h3>
                  <div className="dropdown-grid">
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/reference' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/reference')}
                    >
                      Conversion Charts
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/notepad' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/notepad')}
                    >
                      Notepad
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/stopwatch' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/stopwatch')}
                    >
                      Stopwatch
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/timer' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/timer')}
                    >
                      Timer
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/countdown' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/countdown')}
                    >
                      Countdown
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/worldclock' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/worldclock')}
                    >
                      World Clock
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/temperature' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/temperature')}
                    >
                      Temperature
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/password' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/password')}
                    >
                      Password
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/qrcode' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/qrcode')}
                    >
                      QR Code
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/colorpicker' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/colorpicker')}
                    >
                      Color Picker
                    </button>
                  </div>
                </div>
                <div className="dropdown-section">
                  <h3 className="dropdown-category">Info</h3>
                  <div className="dropdown-grid">
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/privacy' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/privacy')}
                    >
                      Privacy Policy
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/terms' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/terms')}
                    >
                      Terms of Service
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/contact' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/contact')}
                    >
                      Contact
                    </button>
                    <button 
                      className={`dropdown-grid-btn ${location.pathname === '/dev' ? 'active' : ''}`}
                      onClick={() => handleViewChange('/dev')}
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
