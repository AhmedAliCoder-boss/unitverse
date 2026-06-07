import { lazy } from 'react';

// Route configuration with metadata for SEO
export const routeConfig = [
  {
    path: '/',
    component: lazy(() => import('../components/Home')),
    title: 'UnitVerse - Free Online Calculators & Tools',
    description: 'Access 40+ free online calculators, converters, and tools. Unit conversion, scientific calculator, financial calculators, health tools, and more.',
    keywords: 'calculator, converter, unit converter, online calculator, free calculator, math calculator, financial calculator'
  },
  {
    path: '/converter',
    component: lazy(() => import('../components/UnitConverter')),
    title: 'Unit Converter - Convert Length, Weight, Temperature & More',
    description: 'Free online unit converter supporting 42+ categories with 500+ units. Convert length, weight, temperature, volume, area, speed, data, currency and more.',
    keywords: 'unit converter, length converter, weight converter, temperature converter, volume converter, area converter'
  },
  {
    path: '/history',
    component: lazy(() => import('../components/History')),
    title: 'Conversion History - UnitVerse',
    description: 'View your recent unit conversions and calculations. Access your conversion history anytime.',
    keywords: 'conversion history, calculator history, saved calculations'
  },
  {
    path: '/favorites',
    component: lazy(() => import('../components/Favorites')),
    title: 'Favorites - Save Your Favorite Conversions',
    description: 'Save and access your favorite unit conversions and calculations for quick access.',
    keywords: 'favorites, saved conversions, bookmarked calculators'
  },
  {
    path: '/calculator',
    component: lazy(() => import('../components/ScientificCalculator')),
    title: 'Scientific Calculator - Free Online Calculator',
    description: 'Free online scientific calculator with advanced functions. Perform complex calculations with trigonometry, logarithms, and more.',
    keywords: 'scientific calculator, online calculator, math calculator, advanced calculator'
  },
  {
    path: '/percentage',
    component: lazy(() => import('../components/PercentageCalculator')),
    title: 'Percentage Calculator - Calculate Percentages Online',
    description: 'Free percentage calculator. Calculate what is X% of Y, X is what % of Y, and percentage increase/decrease.',
    keywords: 'percentage calculator, percent calculator, calculate percentage'
  },
  {
    path: '/bmi',
    component: lazy(() => import('../components/BMICalculator')),
    title: 'BMI Calculator - Calculate Body Mass Index',
    description: 'Free BMI calculator. Calculate your Body Mass Index with metric and imperial units. Understand your health category.',
    keywords: 'BMI calculator, body mass index, health calculator, weight calculator'
  },
  {
    path: '/reference',
    component: lazy(() => import('../components/ReferenceTables')),
    title: 'Conversion Charts & Reference Tables',
    description: 'Comprehensive conversion charts and reference tables for quick unit conversions. Length, weight, temperature, and more.',
    keywords: 'conversion charts, reference tables, unit conversion table'
  },
  {
    path: '/fraction',
    component: lazy(() => import('../components/FractionCalculator')),
    title: 'Fraction Calculator - Add, Subtract, Multiply, Divide Fractions',
    description: 'Free fraction calculator. Perform arithmetic operations on fractions with step-by-step solutions.',
    keywords: 'fraction calculator, fraction math, add fractions, subtract fractions'
  },
  {
    path: '/average',
    component: lazy(() => import('../components/AverageCalculator')),
    title: 'Average Calculator - Calculate Mean, Median, Mode',
    description: 'Free average calculator. Calculate mean, median, and mode of a set of numbers.',
    keywords: 'average calculator, mean calculator, median calculator, mode calculator'
  },
  {
    path: '/grade',
    component: lazy(() => import('../components/GradeCalculator')),
    title: 'Grade Calculator - Calculate Final Grades',
    description: 'Free grade calculator. Calculate your final grades based on assignments, quizzes, and exams.',
    keywords: 'grade calculator, final grade calculator, student grade calculator'
  },
  {
    path: '/gpa',
    component: lazy(() => import('../components/GPACalculator')),
    title: 'GPA Calculator - Calculate Grade Point Average',
    description: 'Free GPA calculator. Calculate your cumulative and semester GPA with support for different grading scales.',
    keywords: 'GPA calculator, grade point average, college GPA, high school GPA'
  },
  {
    path: '/mortgage',
    component: lazy(() => import('../components/MortgageCalculator')),
    title: 'Mortgage Calculator - Calculate Monthly Payments',
    description: 'Free mortgage calculator. Calculate monthly mortgage payments, total interest, and amortization schedule.',
    keywords: 'mortgage calculator, home loan calculator, monthly payment calculator'
  },
  {
    path: '/compound',
    component: lazy(() => import('../components/CompoundInterestCalculator')),
    title: 'Compound Interest Calculator - Calculate Investment Growth',
    description: 'Free compound interest calculator. Calculate how your investments grow over time with compound interest.',
    keywords: 'compound interest calculator, investment calculator, savings calculator'
  },
  {
    path: '/notepad',
    component: lazy(() => import('../components/OnlineNotepad')),
    title: 'Online Notepad - Free Text Editor',
    description: 'Free online notepad. Write, edit, and save your notes with auto-save functionality.',
    keywords: 'online notepad, text editor, note taking app, free notepad'
  },
  {
    path: '/age',
    component: lazy(() => import('../components/AgeCalculator')),
    title: 'Age Calculator - Calculate Age from Date of Birth',
    description: 'Free age calculator. Calculate your exact age in years, months, days, hours, minutes, and seconds.',
    keywords: 'age calculator, date of birth calculator, how old am I'
  },
  {
    path: '/date',
    component: lazy(() => import('../components/DateCalculator')),
    title: 'Date Calculator - Calculate Date Differences',
    description: 'Free date calculator. Calculate the difference between two dates or add/subtract days from a date.',
    keywords: 'date calculator, date difference calculator, days between dates'
  },
  {
    path: '/timecalc',
    component: lazy(() => import('../components/TimeCalculator')),
    title: 'Time Calculator - Calculate Time Differences',
    description: 'Free time calculator. Calculate time differences, add/subtract time, and convert between time units.',
    keywords: 'time calculator, time difference calculator, add time, subtract time'
  },
  {
    path: '/speed',
    component: lazy(() => import('../components/SpeedCalculator')),
    title: 'Speed Calculator - Convert Speed Units',
    description: 'Free speed calculator. Convert between different speed units like mph, km/h, m/s, knots, and more.',
    keywords: 'speed calculator, speed converter, velocity calculator'
  },
  {
    path: '/fuel',
    component: lazy(() => import('../components/FuelCalculator')),
    title: 'Fuel Calculator - Calculate Fuel Cost & Consumption',
    description: 'Free fuel calculator. Calculate fuel cost, fuel consumption, and trip cost estimation.',
    keywords: 'fuel calculator, gas calculator, fuel cost calculator, mpg calculator'
  },
  {
    path: '/loan',
    component: lazy(() => import('../components/LoanCalculator')),
    title: 'Loan Calculator - Calculate Loan Payments',
    description: 'Free loan calculator. Calculate monthly loan payments, total interest, and amortization for any loan.',
    keywords: 'loan calculator, personal loan calculator, payment calculator'
  },
  {
    path: '/investment',
    component: lazy(() => import('../components/InvestmentCalculator')),
    title: 'Investment Calculator - Calculate Investment Returns',
    description: 'Free investment calculator. Calculate potential returns on your investments with different scenarios.',
    keywords: 'investment calculator, ROI calculator, return on investment'
  },
  {
    path: '/savings',
    component: lazy(() => import('../components/SavingsCalculator')),
    title: 'Savings Calculator - Plan Your Savings Goals',
    description: 'Free savings calculator. Plan and calculate your savings goals with compound interest.',
    keywords: 'savings calculator, savings goal calculator, savings plan'
  },
  {
    path: '/discount',
    component: lazy(() => import('../components/DiscountCalculator')),
    title: 'Discount Calculator - Calculate Sale Prices',
    description: 'Free discount calculator. Calculate sale prices, discount amounts, and final prices after discounts.',
    keywords: 'discount calculator, sale calculator, price calculator'
  },
  {
    path: '/tip',
    component: lazy(() => import('../components/TipCalculator')),
    title: 'Tip Calculator - Calculate Tips & Split Bills',
    description: 'Free tip calculator. Calculate tips for restaurants and split bills between multiple people.',
    keywords: 'tip calculator, gratuity calculator, bill splitter'
  },
  {
    path: '/area',
    component: lazy(() => import('../components/AreaCalculator')),
    title: 'Area Calculator - Calculate Area of Shapes',
    description: 'Free area calculator. Calculate the area of various shapes including rectangles, circles, triangles, and more.',
    keywords: 'area calculator, geometry calculator, shape area'
  },
  {
    path: '/volume',
    component: lazy(() => import('../components/VolumeCalculator')),
    title: 'Volume Calculator - Calculate Volume of 3D Shapes',
    description: 'Free volume calculator. Calculate the volume of various 3D shapes including cubes, spheres, cylinders, and more.',
    keywords: 'volume calculator, geometry calculator, 3D volume'
  },
  {
    path: '/perimeter',
    component: lazy(() => import('../components/PerimeterCalculator')),
    title: 'Perimeter Calculator - Calculate Perimeter of Shapes',
    description: 'Free perimeter calculator. Calculate the perimeter of various shapes including rectangles, circles, triangles, and more.',
    keywords: 'perimeter calculator, geometry calculator, shape perimeter'
  },
  {
    path: '/ratio',
    component: lazy(() => import('../components/RatioCalculator')),
    title: 'Ratio Calculator - Calculate & Simplify Ratios',
    description: 'Free ratio calculator. Calculate, simplify, and compare ratios for various applications.',
    keywords: 'ratio calculator, simplify ratio, compare ratios'
  },
  {
    path: '/percentagechange',
    component: lazy(() => import('../components/PercentageChangeCalculator')),
    title: 'Percentage Change Calculator - Calculate % Increase/Decrease',
    description: 'Free percentage change calculator. Calculate percentage increase or decrease between two values.',
    keywords: 'percentage change calculator, percent increase, percent decrease'
  },
  {
    path: '/markup',
    component: lazy(() => import('../components/MarkupCalculator')),
    title: 'Markup Calculator - Calculate Product Markup',
    description: 'Free markup calculator. Calculate markup percentage and selling price based on cost.',
    keywords: 'markup calculator, price markup, product pricing'
  },
  {
    path: '/margin',
    component: lazy(() => import('../components/MarginCalculator')),
    title: 'Margin Calculator - Calculate Profit Margin',
    description: 'Free margin calculator. Calculate profit margin and gross margin for your business.',
    keywords: 'margin calculator, profit margin, gross margin calculator'
  },
  {
    path: '/breakeven',
    component: lazy(() => import('../components/BreakevenCalculator')),
    title: 'Break-Even Calculator - Calculate Break-Even Point',
    description: 'Free break-even calculator. Calculate the break-even point for your business or product.',
    keywords: 'break even calculator, break even point, business calculator'
  },
  {
    path: '/stopwatch',
    component: lazy(() => import('../components/Stopwatch')),
    title: 'Online Stopwatch - Free Stopwatch Timer',
    description: 'Free online stopwatch. Measure time with precision using our easy-to-use stopwatch.',
    keywords: 'online stopwatch, free stopwatch, timer, chronometer'
  },
  {
    path: '/timer',
    component: lazy(() => import('../components/Timer')),
    title: 'Online Timer - Free Countdown Timer',
    description: 'Free online timer. Set countdown timers for any duration with alarm notifications.',
    keywords: 'online timer, countdown timer, free timer, alarm timer'
  },
  {
    path: '/countdown',
    component: lazy(() => import('../components/Countdown')),
    title: 'Countdown to Date - Event Countdown Timer',
    description: 'Free countdown timer. Count down to any specific date or event with our countdown calculator.',
    keywords: 'countdown timer, event countdown, date countdown'
  },
  {
    path: '/worldclock',
    component: lazy(() => import('../components/WorldClock')),
    title: 'World Clock - Current Time Worldwide',
    description: 'Free world clock. Check current time in different cities and time zones around the world.',
    keywords: 'world clock, time zones, international clock, global time'
  },
  {
    path: '/temperature',
    component: lazy(() => import('../components/TemperatureConverter')),
    title: 'Temperature Converter - Celsius, Fahrenheit, Kelvin',
    description: 'Free temperature converter. Convert between Celsius, Fahrenheit, and Kelvin instantly.',
    keywords: 'temperature converter, Celsius to Fahrenheit, Fahrenheit to Celsius'
  },
  {
    path: '/password',
    component: lazy(() => import('../components/PasswordGenerator')),
    title: 'Password Generator - Generate Secure Passwords',
    description: 'Free secure password generator. Create strong, random passwords with customizable options.',
    keywords: 'password generator, secure password, random password, strong password'
  },
  {
    path: '/qrcode',
    component: lazy(() => import('../components/QRCodeGenerator')),
    title: 'QR Code Generator - Create Free QR Codes',
    description: 'Free QR code generator. Create custom QR codes for URLs, text, and more instantly.',
    keywords: 'QR code generator, create QR code, free QR code, QR maker'
  },
  {
    path: '/colorpicker',
    component: lazy(() => import('../components/ColorPicker')),
    title: 'Color Picker - Pick & Convert Colors',
    description: 'Free color picker tool. Pick colors, convert between color formats, and get color codes.',
    keywords: 'color picker, color converter, hex color, RGB color'
  },
  {
    path: '/privacy',
    component: lazy(() => import('../components/PrivacyPolicy')),
    title: 'Privacy Policy - UnitVerse',
    description: 'UnitVerse privacy policy. Learn how we protect your data and privacy.',
    keywords: 'privacy policy, data protection, user privacy'
  },
  {
    path: '/terms',
    component: lazy(() => import('../components/TermsOfServices')),
    title: 'Terms of Service - UnitVerse',
    description: 'UnitVerse terms of service. Read our terms and conditions for using our services.',
    keywords: 'terms of service, terms and conditions, user agreement'
  },
  {
    path: '/contact',
    component: lazy(() => import('../components/Contact')),
    title: 'Contact Us - UnitVerse',
    description: 'Contact UnitVerse support team. Get help, report issues, or send feedback.',
    keywords: 'contact us, support, help, feedback'
  },
  {
    path: '/dev',
    component: lazy(() => import('../components/Dev')),
    title: 'Support the Developer - UnitVerse',
    description: 'Support the creator of UnitVerse with donations, developer information, and future roadmap details.',
    keywords: 'developer support, donate, developer info, unitverse'
  },
  {
    path: '*',
    component: lazy(() => import('../components/NotFound')),
    title: 'Page Not Found - UnitVerse',
    description: 'The page you are looking for does not exist.',
    keywords: '404, page not found, error'
  }
];

// Get route metadata by path
export const getRouteMeta = (path) => {
  const route = routeConfig.find(r => r.path === path || (r.path === '*' && path !== '/'));
  return route || routeConfig[0]; // Default to home if not found
};
