const ColorTable = ({ onCopy, sortConfig, onSort, searchQuery }) => {
  // RGB Color data - Expanded
  const colorData = [
    { name: 'Black', hex: '#000000', rgb: 'rgb(0, 0, 0)' },
    { name: 'White', hex: '#FFFFFF', rgb: 'rgb(255, 255, 255)' },
    { name: 'Red', hex: '#FF0000', rgb: 'rgb(255, 0, 0)' },
    { name: 'Green', hex: '#00FF00', rgb: 'rgb(0, 255, 0)' },
    { name: 'Blue', hex: '#0000FF', rgb: 'rgb(0, 0, 255)' },
    { name: 'Yellow', hex: '#FFFF00', rgb: 'rgb(255, 255, 0)' },
    { name: 'Cyan', hex: '#00FFFF', rgb: 'rgb(0, 255, 255)' },
    { name: 'Magenta', hex: '#FF00FF', rgb: 'rgb(255, 0, 255)' },
    { name: 'Orange', hex: '#FFA500', rgb: 'rgb(255, 165, 0)' },
    { name: 'Purple', hex: '#800080', rgb: 'rgb(128, 0, 128)' },
    { name: 'Pink', hex: '#FFC0CB', rgb: 'rgb(255, 192, 203)' },
    { name: 'Brown', hex: '#A52A2A', rgb: 'rgb(165, 42, 42)' },
    { name: 'Gray', hex: '#808080', rgb: 'rgb(128, 128, 128)' },
    { name: 'Light Gray', hex: '#D3D3D3', rgb: 'rgb(211, 211, 211)' },
    { name: 'Dark Gray', hex: '#404040', rgb: 'rgb(64, 64, 64)' },
    { name: 'Lime', hex: '#00FF00', rgb: 'rgb(0, 255, 0)' },
    { name: 'Maroon', hex: '#800000', rgb: 'rgb(128, 0, 0)' },
    { name: 'Navy', hex: '#000080', rgb: 'rgb(0, 0, 128)' },
    { name: 'Olive', hex: '#808000', rgb: 'rgb(128, 128, 0)' },
    { name: 'Teal', hex: '#008080', rgb: 'rgb(0, 128, 128)' },
    { name: 'Violet', hex: '#EE82EE', rgb: 'rgb(238, 130, 238)' },
    { name: 'Indigo', hex: '#4B0082', rgb: 'rgb(75, 0, 130)' },
    { name: 'Gold', hex: '#FFD700', rgb: 'rgb(255, 215, 0)' },
    { name: 'Silver', hex: '#C0C0C0', rgb: 'rgb(192, 192, 192)' },
    { name: 'Coral', hex: '#FF7F50', rgb: 'rgb(255, 127, 80)' },
    { name: 'Crimson', hex: '#DC143C', rgb: 'rgb(220, 20, 60)' },
    { name: 'Dark Blue', hex: '#00008B', rgb: 'rgb(0, 0, 139)' },
    { name: 'Dark Green', hex: '#006400', rgb: 'rgb(0, 100, 0)' },
    { name: 'Dark Orange', hex: '#FF8C00', rgb: 'rgb(255, 140, 0)' },
    { name: 'Dark Red', hex: '#8B0000', rgb: 'rgb(139, 0, 0)' },
    { name: 'Dark Violet', hex: '#9400D3', rgb: 'rgb(148, 0, 211)' },
    { name: 'Deep Pink', hex: '#FF1493', rgb: 'rgb(255, 20, 147)' },
    { name: 'Forest Green', hex: '#228B22', rgb: 'rgb(34, 139, 34)' },
    { name: 'Hot Pink', hex: '#FF69B4', rgb: 'rgb(255, 105, 180)' },
    { name: 'Lavender', hex: '#E6E6FA', rgb: 'rgb(230, 230, 250)' },
    { name: 'Lawn Green', hex: '#7CFC00', rgb: 'rgb(124, 252, 0)' },
    { name: 'Light Blue', hex: '#ADD8E6', rgb: 'rgb(173, 216, 230)' },
    { name: 'Light Green', hex: '#90EE90', rgb: 'rgb(144, 238, 144)' },
    { name: 'Light Pink', hex: '#FFB6C1', rgb: 'rgb(255, 182, 193)' },
    { name: 'Light Yellow', hex: '#FFFFE0', rgb: 'rgb(255, 255, 224)' },
    { name: 'Medium Purple', hex: '#9370DB', rgb: 'rgb(147, 112, 219)' },
    { name: 'Midnight Blue', hex: '#191970', rgb: 'rgb(25, 25, 112)' },
    { name: 'Mint Cream', hex: '#F5FFFA', rgb: 'rgb(245, 255, 250)' },
    { name: 'Old Lace', hex: '#FDF5E6', rgb: 'rgb(253, 245, 230)' },
    { name: 'Orchid', hex: '#DA70D6', rgb: 'rgb(218, 112, 214)' },
    { name: 'Pale Green', hex: '#98FB98', rgb: 'rgb(152, 251, 152)' },
    { name: 'Peach Puff', hex: '#FFDAB9', rgb: 'rgb(255, 218, 185)' },
    { name: 'Peru', hex: '#CD853F', rgb: 'rgb(205, 133, 63)' },
    { name: 'Plum', hex: '#DDA0DD', rgb: 'rgb(221, 160, 221)' },
    { name: 'Powder Blue', hex: '#B0E0E6', rgb: 'rgb(176, 224, 230)' },
    { name: 'Rosy Brown', hex: '#BC8F8F', rgb: 'rgb(188, 143, 143)' },
    { name: 'Royal Blue', hex: '#4169E1', rgb: 'rgb(65, 105, 225)' },
    { name: 'Saddle Brown', hex: '#8B4513', rgb: 'rgb(139, 69, 19)' },
    { name: 'Salmon', hex: '#FA8072', rgb: 'rgb(250, 128, 114)' },
    { name: 'Sandy Brown', hex: '#F4A460', rgb: 'rgb(244, 164, 96)' },
    { name: 'Sea Green', hex: '#2E8B57', rgb: 'rgb(46, 139, 87)' },
    { name: 'Sky Blue', hex: '#87CEEB', rgb: 'rgb(135, 206, 235)' },
    { name: 'Slate Blue', hex: '#6A5ACD', rgb: 'rgb(106, 90, 205)' },
    { name: 'Slate Gray', hex: '#708090', rgb: 'rgb(112, 128, 144)' },
    { name: 'Snow', hex: '#FFFAFA', rgb: 'rgb(255, 250, 250)' },
    { name: 'Spring Green', hex: '#00FF7F', rgb: 'rgb(0, 255, 127)' },
    { name: 'Steel Blue', hex: '#4682B4', rgb: 'rgb(70, 130, 180)' },
    { name: 'Tan', hex: '#D2B48C', rgb: 'rgb(210, 180, 140)' },
    { name: 'Thistle', hex: '#D8BFD8', rgb: 'rgb(216, 191, 216)' },
    { name: 'Tomato', hex: '#FF6347', rgb: 'rgb(255, 99, 71)' },
    { name: 'Turquoise', hex: '#40E0D0', rgb: 'rgb(64, 224, 208)' },
    { name: 'Wheat', hex: '#F5DEB3', rgb: 'rgb(245, 222, 179)' },
    { name: 'Alice Blue', hex: '#F0F8FF', rgb: 'rgb(240, 248, 255)' },
    { name: 'Antique White', hex: '#FAEBD7', rgb: 'rgb(250, 235, 215)' },
    { name: 'Azure', hex: '#F0FFFF', rgb: 'rgb(240, 255, 255)' },
    { name: 'Beige', hex: '#F5F5DC', rgb: 'rgb(245, 245, 220)' },
    { name: 'Bisque', hex: '#FFE4C4', rgb: 'rgb(255, 228, 196)' },
    { name: 'Blanched Almond', hex: '#FFEBCD', rgb: 'rgb(255, 235, 205)' },
    { name: 'Blue Violet', hex: '#8A2BE2', rgb: 'rgb(138, 43, 226)' },
    { name: 'Burlywood', hex: '#DEB887', rgb: 'rgb(222, 184, 135)' },
    { name: 'Cadet Blue', hex: '#5F9EA0', rgb: 'rgb(95, 158, 160)' },
    { name: 'Chartreuse', hex: '#7FFF00', rgb: 'rgb(127, 255, 0)' },
    { name: 'Chocolate', hex: '#D2691E', rgb: 'rgb(210, 105, 30)' },
    { name: 'Cornflower Blue', hex: '#6495ED', rgb: 'rgb(100, 149, 237)' },
    { name: 'Cornsilk', hex: '#FFF8DC', rgb: 'rgb(255, 248, 220)' },
    { name: 'Dark Cyan', hex: '#008B8B', rgb: 'rgb(0, 139, 139)' },
    { name: 'Dark Goldenrod', hex: '#B8860B', rgb: 'rgb(184, 134, 11)' },
    { name: 'Dark Khaki', hex: '#BDB76B', rgb: 'rgb(189, 183, 107)' },
    { name: 'Dark Orchid', hex: '#9932CC', rgb: 'rgb(153, 50, 204)' },
    { name: 'Dark Salmon', hex: '#E9967A', rgb: 'rgb(233, 150, 122)' },
    { name: 'Dark Sea Green', hex: '#8FBC8F', rgb: 'rgb(143, 188, 143)' },
    { name: 'Dark Slate Blue', hex: '#483D8B', rgb: 'rgb(72, 61, 139)' },
    { name: 'Dark Slate Gray', hex: '#2F4F4F', rgb: 'rgb(47, 79, 79)' },
    { name: 'Dark Turquoise', hex: '#00CED1', rgb: 'rgb(0, 206, 209)' },
    { name: 'Dim Gray', hex: '#696969', rgb: 'rgb(105, 105, 105)' },
    { name: 'Dodger Blue', hex: '#1E90FF', rgb: 'rgb(30, 144, 255)' },
    { name: 'Firebrick', hex: '#B22222', rgb: 'rgb(178, 34, 34)' },
    { name: 'Floral White', hex: '#FFFAF0', rgb: 'rgb(255, 250, 240)' },
    { name: 'Ghost White', hex: '#F8F8FF', rgb: 'rgb(248, 248, 255)' },
    { name: 'Green Yellow', hex: '#ADFF2F', rgb: 'rgb(173, 255, 47)' },
    { name: 'Honeydew', hex: '#F0FFF0', rgb: 'rgb(240, 255, 240)' },
    { name: 'Ivory', hex: '#FFFFF0', rgb: 'rgb(255, 255, 240)' },
    { name: 'Khaki', hex: '#F0E68C', rgb: 'rgb(240, 230, 140)' },
    { name: 'Lemon Chiffon', hex: '#FFFACD', rgb: 'rgb(255, 250, 205)' },
    { name: 'Light Coral', hex: '#F08080', rgb: 'rgb(240, 128, 128)' },
    { name: 'Light Cyan', hex: '#E0FFFF', rgb: 'rgb(224, 255, 255)' },
    { name: 'Light Goldenrod', hex: '#FAFAD2', rgb: 'rgb(250, 250, 210)' },
    { name: 'Light Sea Green', hex: '#20B2AA', rgb: 'rgb(32, 178, 170)' },
    { name: 'Light Sky Blue', hex: '#87CEFA', rgb: 'rgb(135, 206, 250)' },
    { name: 'Light Slate Gray', hex: '#778899', rgb: 'rgb(119, 136, 153)' },
    { name: 'Lime Green', hex: '#32CD32', rgb: 'rgb(50, 205, 50)' },
    { name: 'Linen', hex: '#FAF0E6', rgb: 'rgb(250, 240, 230)' },
    { name: 'Medium Aquamarine', hex: '#66CDAA', rgb: 'rgb(102, 205, 170)' },
    { name: 'Medium Blue', hex: '#0000CD', rgb: 'rgb(0, 0, 205)' },
    { name: 'Medium Orchid', hex: '#BA55D3', rgb: 'rgb(186, 85, 211)' },
    { name: 'Medium Sea Green', hex: '#3CB371', rgb: 'rgb(60, 179, 113)' },
    { name: 'Medium Slate Blue', hex: '#7B68EE', rgb: 'rgb(123, 104, 238)' },
    { name: 'Medium Spring Green', hex: '#00FA9A', rgb: 'rgb(0, 250, 154)' },
    { name: 'Medium Turquoise', hex: '#48D1CC', rgb: 'rgb(72, 209, 204)' },
    { name: 'Medium Violet Red', hex: '#C71585', rgb: 'rgb(199, 21, 133)' },
    { name: 'Misty Rose', hex: '#FFE4E1', rgb: 'rgb(255, 228, 225)' },
    { name: 'Moccasin', hex: '#FFE4B5', rgb: 'rgb(255, 228, 181)' },
    { name: 'Navajo White', hex: '#FFDEAD', rgb: 'rgb(255, 222, 173)' },
    { name: 'Pale Turquoise', hex: '#AFEEEE', rgb: 'rgb(175, 238, 238)' },
    { name: 'Pale Violet Red', hex: '#DB7093', rgb: 'rgb(219, 112, 147)' },
    { name: 'Papaya Whip', hex: '#FFEFD5', rgb: 'rgb(255, 239, 213)' },
    { name: 'Sea Shell', hex: '#FFF5EE', rgb: 'rgb(255, 245, 238)' },
    { name: 'Sienna', hex: '#A0522D', rgb: 'rgb(160, 82, 45)' },
    { name: 'Thistle', hex: '#D8BFD8', rgb: 'rgb(216, 191, 216)' },
    { name: 'Violet Red', hex: '#D02090', rgb: 'rgb(208, 32, 144)' },
    { name: 'Web Purple', hex: '#800080', rgb: 'rgb(128, 0, 128)' },
  ];

  // Filter data
  const filteredData = searchQuery 
    ? colorData.filter(item =>
        ['name', 'hex'].some(key =>
          String(item[key]).toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : colorData;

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
              Color Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('hex')}
            >
              HEX {sortConfig.key === 'hex' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">RGB</th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Preview</th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((color, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'}>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{color.name}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{color.hex}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{color.rgb}</td>
              <td className="px-4 py-2">
                <div
                  className="w-12 h-8 rounded border border-gray-300 dark:border-gray-600"
                  style={{ backgroundColor: color.hex }}
                />
              </td>
              <td className="px-4 py-2">
                <button
                  onClick={() => onCopy(color.hex)}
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

export default ColorTable;
