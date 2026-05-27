const AsciiTable = ({ onCopy, sortConfig, onSort, searchQuery }) => {
  // ASCII Table data
  const asciiData = [];
  for (let i = 32; i <= 126; i++) {
    asciiData.push({
      decimal: i,
      hex: i.toString(16).toUpperCase(),
      octal: i.toString(8),
      char: String.fromCharCode(i),
      html: `&#${i};`
    });
  }

  // Filter data
  const filteredData = searchQuery 
    ? asciiData.filter(item =>
        ['decimal', 'hex', 'octal', 'char'].some(key =>
          String(item[key]).toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : asciiData;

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
              onClick={() => onSort('decimal')}
            >
              Decimal {sortConfig.key === 'decimal' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('hex')}
            >
              Hex {sortConfig.key === 'hex' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('octal')}
            >
              Octal {sortConfig.key === 'octal' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('char')}
            >
              Character {sortConfig.key === 'char' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">HTML Entity</th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((item, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'}>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{item.decimal}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{item.hex}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{item.octal}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{item.char}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{item.html}</td>
              <td className="px-4 py-2">
                <button
                  onClick={() => onCopy(item.html)}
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

export default AsciiTable;
