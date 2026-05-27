const ChemicalElementsTable = ({ sortConfig, onSort, searchQuery }) => {
  // Chemical Elements (first 20)
  const chemicalElements = [
    { symbol: 'H', name: 'Hydrogen', number: 1, mass: '1.008', group: '1', period: '1' },
    { symbol: 'He', name: 'Helium', number: 2, mass: '4.003', group: '18', period: '1' },
    { symbol: 'Li', name: 'Lithium', number: 3, mass: '6.941', group: '1', period: '2' },
    { symbol: 'Be', name: 'Beryllium', number: 4, mass: '9.012', group: '2', period: '2' },
    { symbol: 'B', name: 'Boron', number: 5, mass: '10.81', group: '13', period: '2' },
    { symbol: 'C', name: 'Carbon', number: 6, mass: '12.01', group: '14', period: '2' },
    { symbol: 'N', name: 'Nitrogen', number: 7, mass: '14.01', group: '15', period: '2' },
    { symbol: 'O', name: 'Oxygen', number: 8, mass: '16.00', group: '16', period: '2' },
    { symbol: 'F', name: 'Fluorine', number: 9, mass: '19.00', group: '17', period: '2' },
    { symbol: 'Ne', name: 'Neon', number: 10, mass: '20.18', group: '18', period: '2' },
    { symbol: 'Na', name: 'Sodium', number: 11, mass: '22.99', group: '1', period: '3' },
    { symbol: 'Mg', name: 'Magnesium', number: 12, mass: '24.31', group: '2', period: '3' },
    { symbol: 'Al', name: 'Aluminum', number: 13, mass: '26.98', group: '13', period: '3' },
    { symbol: 'Si', name: 'Silicon', number: 14, mass: '28.09', group: '14', period: '3' },
    { symbol: 'P', name: 'Phosphorus', number: 15, mass: '30.97', group: '15', period: '3' },
    { symbol: 'S', name: 'Sulfur', number: 16, mass: '32.07', group: '16', period: '3' },
    { symbol: 'Cl', name: 'Chlorine', number: 17, mass: '35.45', group: '17', period: '3' },
    { symbol: 'Ar', name: 'Argon', number: 18, mass: '39.95', group: '18', period: '3' },
    { symbol: 'K', name: 'Potassium', number: 19, mass: '39.10', group: '1', period: '4' },
    { symbol: 'Ca', name: 'Calcium', number: 20, mass: '40.08', group: '2', period: '4' },
  ];

  // Filter data
  const filteredData = searchQuery 
    ? chemicalElements.filter(item =>
        ['symbol', 'name', 'number', 'mass'].some(key =>
          String(item[key]).toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : chemicalElements;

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
              onClick={() => onSort('symbol')}
            >
              Symbol {sortConfig.key === 'symbol' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('name')}
            >
              Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('number')}
            >
              Atomic Number {sortConfig.key === 'number' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('mass')}
            >
              Atomic Mass {sortConfig.key === 'mass' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Group</th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Period</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((element, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'}>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono font-bold">{element.symbol}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{element.name}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{element.number}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{element.mass}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{element.group}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{element.period}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ChemicalElementsTable;
