import { Provider } from 'react-redux';
import store from './redux/store';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import UnitConverter from './components/UnitConverter';
import History from './components/History';
import Favorites from './components/Favorites';
import ScientificCalculator from './components/ScientificCalculator';
import PercentageCalculator from './components/PercentageCalculator';
import BMICalculator from './components/BMICalculator';
import ReferenceTables from './components/ReferenceTables';
import FractionCalculator from './components/FractionCalculator';
import AverageCalculator from './components/AverageCalculator';
import GradeCalculator from './components/GradeCalculator';
import GPACalculator from './components/GPACalculator';
import MortgageCalculator from './components/MortgageCalculator';
import CompoundInterestCalculator from './components/CompoundInterestCalculator';
import OnlineNotepad from './components/OnlineNotepad';
import AgeCalculator from './components/AgeCalculator';
import DateCalculator from './components/DateCalculator';
import TimeCalculator from './components/TimeCalculator';
import SpeedCalculator from './components/SpeedCalculator';
import FuelCalculator from './components/FuelCalculator';
import LoanCalculator from './components/LoanCalculator';
import InvestmentCalculator from './components/InvestmentCalculator';
import SavingsCalculator from './components/SavingsCalculator';
import DiscountCalculator from './components/DiscountCalculator';
import TipCalculator from './components/TipCalculator';
import AreaCalculator from './components/AreaCalculator';
import VolumeCalculator from './components/VolumeCalculator';
import PerimeterCalculator from './components/PerimeterCalculator';
import RatioCalculator from './components/RatioCalculator';
import PercentageChangeCalculator from './components/PercentageChangeCalculator';
import MarkupCalculator from './components/MarkupCalculator';
import MarginCalculator from './components/MarginCalculator';
import BreakevenCalculator from './components/BreakevenCalculator';
import Stopwatch from './components/Stopwatch';
import Timer from './components/Timer';
import Countdown from './components/Countdown';
import WorldClock from './components/WorldClock';
import TemperatureConverter from './components/TemperatureConverter';
import PasswordGenerator from './components/PasswordGenerator';
import QRCodeGenerator from './components/QRCodeGenerator';
import ColorPicker from './components/ColorPicker';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfServices from './components/TermsOfServices';
import Contact from './components/Contact';
import Dev from './components/Dev';
import NotFound from './components/NotFound';
import ErrorBoundary from './components/ErrorBoundary';
import PWAInstallButton from './components/PWAInstallButton';
import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function AppContent() {
  // Always apply dark theme
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header />
      <main className="flex-1 px-4 sm:px-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/converter" element={<UnitConverter />} />
          <Route path="/history" element={<History />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/calculator" element={<ScientificCalculator />} />
          <Route path="/percentage" element={<PercentageCalculator />} />
          <Route path="/bmi" element={<BMICalculator />} />
          <Route path="/reference" element={<ReferenceTables />} />
          <Route path="/fraction" element={<FractionCalculator />} />
          <Route path="/average" element={<AverageCalculator />} />
          <Route path="/grade" element={<GradeCalculator />} />
          <Route path="/gpa" element={<GPACalculator />} />
          <Route path="/mortgage" element={<MortgageCalculator />} />
          <Route path="/compound" element={<CompoundInterestCalculator />} />
          <Route path="/notepad" element={<OnlineNotepad />} />
          <Route path="/age" element={<AgeCalculator />} />
          <Route path="/date" element={<DateCalculator />} />
          <Route path="/timecalc" element={<TimeCalculator />} />
          <Route path="/speed" element={<SpeedCalculator />} />
          <Route path="/fuel" element={<FuelCalculator />} />
          <Route path="/loan" element={<LoanCalculator />} />
          <Route path="/investment" element={<InvestmentCalculator />} />
          <Route path="/savings" element={<SavingsCalculator />} />
          <Route path="/discount" element={<DiscountCalculator />} />
          <Route path="/tip" element={<TipCalculator />} />
          <Route path="/area" element={<AreaCalculator />} />
          <Route path="/volume" element={<VolumeCalculator />} />
          <Route path="/perimeter" element={<PerimeterCalculator />} />
          <Route path="/ratio" element={<RatioCalculator />} />
          <Route path="/percentagechange" element={<PercentageChangeCalculator />} />
          <Route path="/markup" element={<MarkupCalculator />} />
          <Route path="/margin" element={<MarginCalculator />} />
          <Route path="/breakeven" element={<BreakevenCalculator />} />
          <Route path="/stopwatch" element={<Stopwatch />} />
          <Route path="/timer" element={<Timer />} />
          <Route path="/countdown" element={<Countdown />} />
          <Route path="/worldclock" element={<WorldClock />} />
          <Route path="/temperature" element={<TemperatureConverter />} />
          <Route path="/password" element={<PasswordGenerator />} />
          <Route path="/qrcode" element={<QRCodeGenerator />} />
          <Route path="/colorpicker" element={<ColorPicker />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfServices />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dev" element={<Dev />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={3000} />
      <PWAInstallButton />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <AppContent />
      </Provider>
    </ErrorBoundary>
  );
}

export default App
