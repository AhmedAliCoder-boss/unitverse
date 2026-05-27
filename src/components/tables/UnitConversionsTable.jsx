const UnitConversionsTable = ({ onCopy, sortConfig, onSort, searchQuery }) => {
  // Unit Conversions
  const unitConversions = [
    // Length
    { category: 'Length', from: '1 Meter', to: 'Kilometer', value: '0.001' },
    { category: 'Length', from: '1 Meter', to: 'Centimeter', value: '100' },
    { category: 'Length', from: '1 Meter', to: 'Millimeter', value: '1000' },
    { category: 'Length', from: '1 Meter', to: 'Mile', value: '0.000621' },
    { category: 'Length', from: '1 Meter', to: 'Yard', value: '1.094' },
    { category: 'Length', from: '1 Meter', to: 'Foot', value: '3.281' },
    { category: 'Length', from: '1 Meter', to: 'Inch', value: '39.37' },
    { category: 'Length', from: '1 Kilometer', to: 'Meter', value: '1000' },
    { category: 'Length', from: '1 Kilometer', to: 'Mile', value: '0.621' },
    { category: 'Length', from: '1 Mile', to: 'Kilometer', value: '1.609' },
    { category: 'Length', from: '1 Mile', to: 'Meter', value: '1609.34' },
    { category: 'Length', from: '1 Foot', to: 'Meter', value: '0.305' },
    { category: 'Length', from: '1 Foot', to: 'Inch', value: '12' },
    { category: 'Length', from: '1 Inch', to: 'Centimeter', value: '2.54' },
    { category: 'Length', from: '1 Inch', to: 'Meter', value: '0.0254' },
    { category: 'Length', from: '1 Yard', to: 'Meter', value: '0.914' },
    { category: 'Length', from: '1 Yard', to: 'Foot', value: '3' },
    // Desi Length
    { category: 'Length (Desi)', from: '1 Gaz', to: 'Meter', value: '0.914' },
    { category: 'Length (Desi)', from: '1 Gaz', to: 'Foot', value: '3' },
    { category: 'Length (Desi)', from: '1 Gaz', to: 'Yard', value: '1' },
    { category: 'Length (Desi)', from: '1 Marla', to: 'Square Yard', value: '272.25' },
    { category: 'Length (Desi)', from: '1 Kanal', to: 'Marla', value: '20' },
    { category: 'Length (Desi)', from: '1 Kanal', to: 'Square Yard', value: '5445' },
    { category: 'Length (Desi)', from: '1 Bigha', to: 'Kanal', value: '5' },
    { category: 'Length (Desi)', from: '1 Bigha', to: 'Square Yard', value: '27225' },
    // Weight
    { category: 'Weight', from: '1 Kilogram', to: 'Gram', value: '1000' },
    { category: 'Weight', from: '1 Kilogram', to: 'Milligram', value: '1000000' },
    { category: 'Weight', from: '1 Kilogram', to: 'Pound', value: '2.205' },
    { category: 'Weight', from: '1 Kilogram', to: 'Ounce', value: '35.274' },
    { category: 'Weight', from: '1 Kilogram', to: 'Ton', value: '0.001' },
    { category: 'Weight', from: '1 Pound', to: 'Kilogram', value: '0.454' },
    { category: 'Weight', from: '1 Pound', to: 'Ounce', value: '16' },
    { category: 'Weight', from: '1 Ounce', to: 'Gram', value: '28.35' },
    { category: 'Weight', from: '1 Ounce', to: 'Pound', value: '0.0625' },
    { category: 'Weight', from: '1 Ton', to: 'Kilogram', value: '1000' },
    { category: 'Weight', from: '1 Ton', to: 'Pound', value: '2204.62' },
    // Desi Weight
    { category: 'Weight (Desi)', from: '1 Maund', to: 'Kilogram', value: '37.324' },
    { category: 'Weight (Desi)', from: '1 Maund', to: 'Kilogram (Pakistan)', value: '40' },
    { category: 'Weight (Desi)', from: '1 Tola', to: 'Gram', value: '11.664' },
    { category: 'Weight (Desi)', from: '1 Tola', to: 'Gram (Pakistan)', value: '12.5' },
    { category: 'Weight (Desi)', from: '1 Seer', to: 'Kilogram', value: '0.933' },
    { category: 'Weight (Desi)', from: '1 Seer', to: 'Kilogram (Pakistan)', value: '1' },
    { category: 'Weight (Desi)', from: '1 Maund', to: 'Seer', value: '40' },
    { category: 'Weight (Desi)', from: '1 Maund', to: 'Tola', value: '3200' },
    // Temperature
    { category: 'Temperature', from: '0°C', to: 'Fahrenheit', value: '32' },
    { category: 'Temperature', from: '0°C', to: 'Kelvin', value: '273.15' },
    { category: 'Temperature', from: '100°C', to: 'Fahrenheit', value: '212' },
    { category: 'Temperature', from: '100°C', to: 'Kelvin', value: '373.15' },
    { category: 'Temperature', from: '32°F', to: 'Celsius', value: '0' },
    { category: 'Temperature', from: '32°F', to: 'Kelvin', value: '273.15' },
    { category: 'Temperature', from: '212°F', to: 'Celsius', value: '100' },
    { category: 'Temperature', from: '212°F', to: 'Kelvin', value: '373.15' },
    { category: 'Temperature', from: '0 K', to: 'Celsius', value: '-273.15' },
    { category: 'Temperature', from: '0 K', to: 'Fahrenheit', value: '-459.67' },
    // Volume
    { category: 'Volume', from: '1 Liter', to: 'Milliliter', value: '1000' },
    { category: 'Volume', from: '1 Liter', to: 'Gallon (US)', value: '0.264' },
    { category: 'Volume', from: '1 Liter', to: 'Gallon (UK)', value: '0.22' },
    { category: 'Volume', from: '1 Liter', to: 'Cup (US)', value: '4.227' },
    { category: 'Volume', from: '1 Liter', to: 'Pint (US)', value: '2.113' },
    { category: 'Volume', from: '1 Liter', to: 'Quart (US)', value: '1.057' },
    { category: 'Volume', from: '1 Gallon (US)', to: 'Liter', value: '3.785' },
    { category: 'Volume', from: '1 Gallon (US)', to: 'Quart (US)', value: '4' },
    { category: 'Volume', from: '1 Gallon (US)', to: 'Cup (US)', value: '16' },
    { category: 'Volume', from: '1 Gallon (UK)', to: 'Liter', value: '4.546' },
    { category: 'Volume', from: '1 Cup (US)', to: 'Milliliter', value: '236.59' },
    { category: 'Volume', from: '1 Tablespoon (US)', to: 'Milliliter', value: '14.79' },
    { category: 'Volume', from: '1 Teaspoon (US)', to: 'Milliliter', value: '4.93' },
    // Area
    { category: 'Area', from: '1 Square Meter', to: 'Square Foot', value: '10.764' },
    { category: 'Area', from: '1 Square Meter', to: 'Square Yard', value: '1.196' },
    { category: 'Area', from: '1 Square Meter', to: 'Acre', value: '0.000247' },
    { category: 'Area', from: '1 Square Meter', to: 'Hectare', value: '0.0001' },
    { category: 'Area', from: '1 Acre', to: 'Square Meter', value: '4046.86' },
    { category: 'Area', from: '1 Acre', to: 'Square Foot', value: '43560' },
    { category: 'Area', from: '1 Hectare', to: 'Acre', value: '2.471' },
    { category: 'Area', from: '1 Hectare', to: 'Square Meter', value: '10000' },
    { category: 'Area', from: '1 Square Mile', to: 'Acre', value: '640' },
    { category: 'Area', from: '1 Square Mile', to: 'Square Kilometer', value: '2.59' },
    // Desi Area
    { category: 'Area (Desi)', from: '1 Marla', to: 'Square Yard', value: '272.25' },
    { category: 'Area (Desi)', from: '1 Marla', to: 'Square Meter', value: '25.29' },
    { category: 'Area (Desi)', from: '1 Kanal', to: 'Marla', value: '20' },
    { category: 'Area (Desi)', from: '1 Kanal', to: 'Square Yard', value: '5445' },
    { category: 'Area (Desi)', from: '1 Kanal', to: 'Square Meter', value: '505.86' },
    { category: 'Area (Desi)', from: '1 Bigha', to: 'Kanal', value: '5' },
    { category: 'Area (Desi)', from: '1 Bigha', to: 'Square Yard', value: '27225' },
    { category: 'Area (Desi)', from: '1 Bigha', to: 'Acre', value: '2.5' },
    { category: 'Area (Desi)', from: '1 Acre', to: 'Kanal', value: '8' },
    { category: 'Area (Desi)', from: '1 Acre', to: 'Marla', value: '160' },
    // Speed
    { category: 'Speed', from: '1 km/h', to: 'm/s', value: '0.278' },
    { category: 'Speed', from: '1 km/h', to: 'mph', value: '0.621' },
    { category: 'Speed', from: '1 mph', to: 'km/h', value: '1.609' },
    { category: 'Speed', from: '1 mph', to: 'm/s', value: '0.447' },
    { category: 'Speed', from: '1 m/s', to: 'km/h', value: '3.6' },
    { category: 'Speed', from: '1 m/s', to: 'mph', value: '2.237' },
    { category: 'Speed', from: '1 Knot', to: 'km/h', value: '1.852' },
    { category: 'Speed', from: '1 Knot', to: 'mph', value: '1.151' },
    { category: 'Speed', from: 'Mach 1', to: 'km/h', value: '1225.04' },
    { category: 'Speed', from: 'Speed of Light', to: 'km/h', value: '1079252848.8' },
    // Time
    { category: 'Time', from: '1 Minute', to: 'Seconds', value: '60' },
    { category: 'Time', from: '1 Hour', to: 'Minutes', value: '60' },
    { category: 'Time', from: '1 Hour', to: 'Seconds', value: '3600' },
    { category: 'Time', from: '1 Day', to: 'Hours', value: '24' },
    { category: 'Time', from: '1 Day', to: 'Seconds', value: '86400' },
    { category: 'Time', from: '1 Week', to: 'Days', value: '7' },
    { category: 'Time', from: '1 Month', to: 'Days', value: '30.44' },
    { category: 'Time', from: '1 Year', to: 'Days', value: '365.25' },
    { category: 'Time', from: '1 Year', to: 'Weeks', value: '52.18' },
    { category: 'Time', from: '1 Decade', to: 'Years', value: '10' },
    { category: 'Time', from: '1 Century', to: 'Years', value: '100' },
    // Data
    { category: 'Data', from: '1 Byte', to: 'Bits', value: '8' },
    { category: 'Data', from: '1 Kilobyte', to: 'Bytes', value: '1024' },
    { category: 'Data', from: '1 Megabyte', to: 'Kilobytes', value: '1024' },
    { category: 'Data', from: '1 Gigabyte', to: 'Megabytes', value: '1024' },
    { category: 'Data', from: '1 Terabyte', to: 'Gigabytes', value: '1024' },
    { category: 'Data', from: '1 Petabyte', to: 'Terabytes', value: '1024' },
    { category: 'Data', from: '1 Gigabyte', to: 'Megabytes (decimal)', value: '1000' },
    { category: 'Data', from: '1 Terabyte', to: 'Gigabytes (decimal)', value: '1000' },
    // Pressure
    { category: 'Pressure', from: '1 Pascal', to: 'Bar', value: '0.00001' },
    { category: 'Pressure', from: '1 Bar', to: 'Pascal', value: '100000' },
    { category: 'Pressure', from: '1 Bar', to: 'PSI', value: '14.504' },
    { category: 'Pressure', from: '1 ATM', to: 'Pascal', value: '101325' },
    { category: 'Pressure', from: '1 ATM', to: 'Bar', value: '1.013' },
    { category: 'Pressure', from: '1 ATM', to: 'PSI', value: '14.696' },
    { category: 'Pressure', from: '1 PSI', to: 'Pascal', value: '6894.76' },
    { category: 'Pressure', from: '1 PSI', to: 'Bar', value: '0.069' },
    // Energy
    { category: 'Energy', from: '1 Joule', to: 'Calorie', value: '0.239' },
    { category: 'Energy', from: '1 Calorie', to: 'Joules', value: '4.184' },
    { category: 'Energy', from: '1 Kilocalorie', to: 'Calories', value: '1000' },
    { category: 'Energy', from: '1 Kilocalorie', to: 'Joules', value: '4184' },
    { category: 'Energy', from: '1 BTU', to: 'Joules', value: '1055.06' },
    { category: 'Energy', from: '1 BTU', to: 'Calories', value: '252.16' },
    { category: 'Energy', from: '1 kWh', to: 'Joules', value: '3600000' },
    { category: 'Energy', from: '1 kWh', to: 'BTU', value: '3412.14' },
    // Power
    { category: 'Power', from: '1 Watt', to: 'Horsepower', value: '0.00134' },
    { category: 'Power', from: '1 Horsepower', to: 'Watts', value: '745.7' },
    { category: 'Power', from: '1 Kilowatt', to: 'Horsepower', value: '1.341' },
    { category: 'Power', from: '1 Kilowatt', to: 'Watts', value: '1000' },
    { category: 'Power', from: '1 Megawatt', to: 'Kilowatts', value: '1000' },
    { category: 'Power', from: '1 BTU/h', to: 'Watts', value: '0.293' },
  ];

  // Filter data
  const filteredData = searchQuery 
    ? unitConversions.filter(item =>
        ['category', 'from', 'to', 'value'].some(key =>
          String(item[key]).toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : unitConversions;

  // Sort data
  const sortedData = sortConfig.key
    ? [...filteredData].sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      })
    : filteredData;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700">
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('category')}
            >
              Category {sortConfig.key === 'category' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('from')}
            >
              From {sortConfig.key === 'from' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('to')}
            >
              To {sortConfig.key === 'to' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('value')}
            >
              Value {sortConfig.key === 'value' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((unit, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'}>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-medium">{unit.category}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{unit.from}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{unit.to}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{unit.value}</td>
              <td className="px-4 py-2">
                <button
                  onClick={() => onCopy(`${unit.from} = ${unit.value} ${unit.to}`)}
                  className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-xs"
                >
                  Copy
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UnitConversionsTable;
