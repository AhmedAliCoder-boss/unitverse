const MathConstantsTable = ({ onCopy, sortConfig, onSort, searchQuery }) => {
  // Mathematical Constants
  const mathConstants = [
    { name: 'Pi (π)', value: '3.141592653589793', description: 'Ratio of circle circumference to diameter' },
    { name: 'Euler\'s Number (e)', value: '2.718281828459045', description: 'Base of natural logarithm' },
    { name: 'Golden Ratio (φ)', value: '1.618033988749895', description: 'Divine proportion' },
    { name: 'Square Root of 2', value: '1.414213562373095', description: 'Diagonal of unit square' },
    { name: 'Square Root of 3', value: '1.732050807568877', description: 'Height of equilateral triangle' },
    { name: 'Square Root of 5', value: '2.23606797749979', description: 'Related to golden ratio' },
    { name: 'Natural Log of 2', value: '0.693147180559945', description: 'ln(2)' },
    { name: 'Natural Log of 10', value: '2.302585092994046', description: 'ln(10)' },
    { name: 'Log10 of 2', value: '0.301029995663981', description: 'log10(2)' },
    { name: 'Log10 of e', value: '0.434294481903252', description: 'log10(e)' },
    { name: 'Avogadro\'s Number', value: '6.02214076e23', description: 'Atoms in a mole' },
    { name: 'Planck Constant', value: '6.62607015e-34', description: 'Quantum of action' },
    { name: 'Speed of Light', value: '299792458', description: 'm/s in vacuum' },
    { name: 'Gravitational Constant', value: '6.67430e-11', description: 'G constant' },
    { name: 'Boltzmann Constant', value: '1.380649e-23', description: 'Thermal energy constant' },
    { name: 'Fine Structure Constant', value: '0.0072973525693', description: 'α constant' },
    { name: 'Rydberg Constant', value: '10973731.6', description: 'Spectral lines' },
    { name: 'Stefan-Boltzmann Constant', value: '5.670374419e-8', description: 'Radiation constant' },
  ];

  // Filter data
  const filteredData = searchQuery 
    ? mathConstants.filter(item =>
        ['name', 'value', 'description'].some(key =>
          String(item[key]).toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : mathConstants;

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
              onClick={() => onSort('name')}
            >
              Constant {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('value')}
            >
              Value {sortConfig.key === 'value' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Description</th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((constant, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'}>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{constant.name}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{constant.value}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{constant.description}</td>
              <td className="px-4 py-2">
                <button
                  onClick={() => onCopy(constant.value)}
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

export default MathConstantsTable;
