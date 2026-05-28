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
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function AppContent() {
  const { currentView } = useSelector((state) => state.ui);

  // Always apply dark theme
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home />;
      case 'converter':
        return <UnitConverter />;
      case 'history':
        return <History />;
      case 'favorites':
        return <Favorites />;
      case 'calculator':
        return <ScientificCalculator />;
      case 'percentage':
        return <PercentageCalculator />;
      case 'bmi':
        return <BMICalculator />;
      case 'reference':
        return <ReferenceTables />;
      case 'fraction':
        return <FractionCalculator />;
      case 'average':
        return <AverageCalculator />;
      case 'grade':
        return <GradeCalculator />;
      case 'gpa':
        return <GPACalculator />;
      case 'mortgage':
        return <MortgageCalculator />;
      case 'compound':
        return <CompoundInterestCalculator />;
      case 'notepad':
        return <OnlineNotepad />;
      case 'age':
        return <AgeCalculator />;
      case 'date':
        return <DateCalculator />;
      case 'timecalc':
        return <TimeCalculator />;
      case 'speed':
        return <SpeedCalculator />;
      case 'fuel':
        return <FuelCalculator />;
      case 'loan':
        return <LoanCalculator />;
      case 'investment':
        return <InvestmentCalculator />;
      case 'savings':
        return <SavingsCalculator />;
      case 'discount':
        return <DiscountCalculator />;
      case 'tip':
        return <TipCalculator />;
      case 'area':
        return <AreaCalculator />;
      case 'volume':
        return <VolumeCalculator />;
      case 'perimeter':
        return <PerimeterCalculator />;
      case 'ratio':
        return <RatioCalculator />;
      case 'percentagechange':
        return <PercentageChangeCalculator />;
      case 'markup':
        return <MarkupCalculator />;
      case 'margin':
        return <MarginCalculator />;
      case 'breakeven':
        return <BreakevenCalculator />;
      case 'stopwatch':
        return <Stopwatch />;
      case 'timer':
        return <Timer />;
      case 'countdown':
        return <Countdown />;
      case 'worldclock':
        return <WorldClock />;
      case 'temperature':
        return <TemperatureConverter />;
      case 'password':
        return <PasswordGenerator />;
      case 'qrcode':
        return <QRCodeGenerator />;
      case 'colorpicker':
        return <ColorPicker />;
      case 'privacy':
        return <PrivacyPolicy />;
      case 'terms':
        return <TermsOfServices />;
      case 'contact':
        return <Contact />;
      case 'dev':
        return <Dev />;
      default:
        return <NotFound />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header />
      <main className="flex-1 px-4 sm:px-6">
        {renderView()}
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={3000} />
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
