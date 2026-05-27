const HtmlEntitiesTable = ({ onCopy, sortConfig, onSort, searchQuery }) => {
  // HTML Entity data - Expanded
  const htmlEntities = [
    { entity: '&nbsp;', name: 'Non-breaking space', code: '160' },
    { entity: '&lt;', name: 'Less than', code: '60' },
    { entity: '&gt;', name: 'Greater than', code: '62' },
    { entity: '&amp;', name: 'Ampersand', code: '38' },
    { entity: '&quot;', name: 'Quotation mark', code: '34' },
    { entity: '&apos;', name: 'Apostrophe', code: '39' },
    { entity: '&copy;', name: 'Copyright', code: '169' },
    { entity: '&reg;', name: 'Registered trademark', code: '174' },
    { entity: '&trade;', name: 'Trademark', code: '8482' },
    { entity: '&euro;', name: 'Euro', code: '8364' },
    { entity: '&pound;', name: 'Pound', code: '163' },
    { entity: '&yen;', name: 'Yen', code: '165' },
    { entity: '&cent;', name: 'Cent', code: '162' },
    { entity: '&deg;', name: 'Degree', code: '176' },
    { entity: '&plusmn;', name: 'Plus minus', code: '177' },
    { entity: '&times;', name: 'Multiplication', code: '215' },
    { entity: '&divide;', name: 'Division', code: '247' },
    { entity: '&micro;', name: 'Micro', code: '181' },
    { entity: '&para;', name: 'Paragraph', code: '182' },
    { entity: '&middot;', name: 'Middle dot', code: '183' },
    { entity: '&sect;', name: 'Section', code: '167' },
    { entity: '&uml;', name: 'Diaeresis', code: '168' },
    { entity: '&ordf;', name: 'Feminine ordinal', code: '170' },
    { entity: '&ordm;', name: 'Masculine ordinal', code: '186' },
    { entity: '&sup1;', name: 'Superscript 1', code: '185' },
    { entity: '&sup2;', name: 'Superscript 2', code: '178' },
    { entity: '&sup3;', name: 'Superscript 3', code: '179' },
    { entity: '&acute;', name: 'Acute accent', code: '180' },
    { entity: '&cedil;', name: 'Cedilla', code: '184' },
    { entity: '&laquo;', name: 'Left angle quotes', code: '171' },
    { entity: '&raquo;', name: 'Right angle quotes', code: '187' },
    { entity: '&not;', name: 'Not sign', code: '172' },
    { entity: '&shy;', name: 'Soft hyphen', code: '173' },
    { entity: '&macr;', name: 'Macron', code: '175' },
    { entity: '&iexcl;', name: 'Inverted exclamation', code: '161' },
    { entity: '&iquest;', name: 'Inverted question', code: '191' },
    { entity: '&frac12;', name: 'One half', code: '189' },
    { entity: '&frac14;', name: 'One quarter', code: '188' },
    { entity: '&frac34;', name: 'Three quarters', code: '190' },
    { entity: '&Agrave;', name: 'A grave', code: '192' },
    { entity: '&Aacute;', name: 'A acute', code: '193' },
    { entity: '&Acirc;', name: 'A circumflex', code: '194' },
    { entity: '&Atilde;', name: 'A tilde', code: '195' },
    { entity: '&Auml;', name: 'A diaeresis', code: '196' },
    { entity: '&Aring;', name: 'A ring', code: '197' },
    { entity: '&AElig;', name: 'AE ligature', code: '198' },
    { entity: '&Ccedil;', name: 'C cedilla', code: '199' },
    { entity: '&Egrave;', name: 'E grave', code: '200' },
    { entity: '&Eacute;', name: 'E acute', code: '201' },
    { entity: '&Ecirc;', name: 'E circumflex', code: '202' },
    { entity: '&Euml;', name: 'E diaeresis', code: '203' },
    { entity: '&Igrave;', name: 'I grave', code: '204' },
    { entity: '&Iacute;', name: 'I acute', code: '205' },
    { entity: '&Icirc;', name: 'I circumflex', code: '206' },
    { entity: '&Iuml;', name: 'I diaeresis', code: '207' },
    { entity: '&ETH;', name: 'Eth', code: '208' },
    { entity: '&Ntilde;', name: 'N tilde', code: '209' },
    { entity: '&Ograve;', name: 'O grave', code: '210' },
    { entity: '&Oacute;', name: 'O acute', code: '211' },
    { entity: '&Ocirc;', name: 'O circumflex', code: '212' },
    { entity: '&Otilde;', name: 'O tilde', code: '213' },
    { entity: '&Ouml;', name: 'O diaeresis', code: '214' },
    { entity: '&times;', name: 'Multiplication', code: '215' },
    { entity: '&Oslash;', name: 'O slash', code: '216' },
    { entity: '&Ugrave;', name: 'U grave', code: '217' },
    { entity: '&Uacute;', name: 'U acute', code: '218' },
    { entity: '&Ucirc;', name: 'U circumflex', code: '219' },
    { entity: '&Uuml;', name: 'U diaeresis', code: '220' },
    { entity: '&Yacute;', name: 'Y acute', code: '221' },
    { entity: '&THORN;', name: 'Thorn', code: '222' },
    { entity: '&szlig;', name: 'Sharp s', code: '223' },
    { entity: '&agrave;', name: 'a grave', code: '224' },
    { entity: '&aacute;', name: 'a acute', code: '225' },
    { entity: '&acirc;', name: 'a circumflex', code: '226' },
    { entity: '&atilde;', name: 'a tilde', code: '227' },
    { entity: '&auml;', name: 'a diaeresis', code: '228' },
    { entity: '&aring;', name: 'a ring', code: '229' },
    { entity: '&aelig;', name: 'ae ligature', code: '230' },
    { entity: '&ccedil;', name: 'c cedilla', code: '231' },
    { entity: '&egrave;', name: 'e grave', code: '232' },
    { entity: '&eacute;', name: 'e acute', code: '233' },
    { entity: '&ecirc;', name: 'e circumflex', code: '234' },
    { entity: '&euml;', name: 'e diaeresis', code: '235' },
    { entity: '&igrave;', name: 'i grave', code: '236' },
    { entity: '&iacute;', name: 'i acute', code: '237' },
    { entity: '&icirc;', name: 'i circumflex', code: '238' },
    { entity: '&iuml;', name: 'i diaeresis', code: '239' },
    { entity: '&eth;', name: 'eth', code: '240' },
    { entity: '&ntilde;', name: 'n tilde', code: '241' },
    { entity: '&ograve;', name: 'o grave', code: '242' },
    { entity: '&oacute;', name: 'o acute', code: '243' },
    { entity: '&ocirc;', name: 'o circumflex', code: '244' },
    { entity: '&otilde;', name: 'o tilde', code: '245' },
    { entity: '&ouml;', name: 'o diaeresis', code: '246' },
    { entity: '&divide;', name: 'Division', code: '247' },
    { entity: '&oslash;', name: 'o slash', code: '248' },
    { entity: '&ugrave;', name: 'u grave', code: '249' },
    { entity: '&uacute;', name: 'u acute', code: '250' },
    { entity: '&ucirc;', name: 'u circumflex', code: '251' },
    { entity: '&uuml;', name: 'u diaeresis', code: '252' },
    { entity: '&yacute;', name: 'y acute', code: '253' },
    { entity: '&thorn;', name: 'thorn', code: '254' },
    { entity: '&yuml;', name: 'y diaeresis', code: '255' },
    { entity: '&Alpha;', name: 'Alpha', code: '913' },
    { entity: '&Beta;', name: 'Beta', code: '914' },
    { entity: '&Gamma;', name: 'Gamma', code: '915' },
    { entity: '&Delta;', name: 'Delta', code: '916' },
    { entity: '&Epsilon;', name: 'Epsilon', code: '917' },
    { entity: '&Zeta;', name: 'Zeta', code: '918' },
    { entity: '&Eta;', name: 'Eta', code: '919' },
    { entity: '&Theta;', name: 'Theta', code: '920' },
    { entity: '&Iota;', name: 'Iota', code: '921' },
    { entity: '&Kappa;', name: 'Kappa', code: '922' },
    { entity: '&Lambda;', name: 'Lambda', code: '923' },
    { entity: '&Mu;', name: 'Mu', code: '924' },
    { entity: '&Nu;', name: 'Nu', code: '925' },
    { entity: '&Xi;', name: 'Xi', code: '926' },
    { entity: '&Omicron;', name: 'Omicron', code: '927' },
    { entity: '&Pi;', name: 'Pi', code: '928' },
    { entity: '&Rho;', name: 'Rho', code: '929' },
    { entity: '&Sigma;', name: 'Sigma', code: '931' },
    { entity: '&Tau;', name: 'Tau', code: '932' },
    { entity: '&Upsilon;', name: 'Upsilon', code: '933' },
    { entity: '&Phi;', name: 'Phi', code: '934' },
    { entity: '&Chi;', name: 'Chi', code: '935' },
    { entity: '&Psi;', name: 'Psi', code: '936' },
    { entity: '&Omega;', name: 'Omega', code: '937' },
    { entity: '&alpha;', name: 'alpha', code: '945' },
    { entity: '&beta;', name: 'beta', code: '946' },
    { entity: '&gamma;', name: 'gamma', code: '947' },
    { entity: '&delta;', name: 'delta', code: '948' },
    { entity: '&epsilon;', name: 'epsilon', code: '949' },
    { entity: '&zeta;', name: 'zeta', code: '950' },
    { entity: '&eta;', name: 'eta', code: '951' },
    { entity: '&theta;', name: 'theta', code: '952' },
    { entity: '&iota;', name: 'iota', code: '953' },
    { entity: '&kappa;', name: 'kappa', code: '954' },
    { entity: '&lambda;', name: 'lambda', code: '955' },
    { entity: '&mu;', name: 'mu', code: '956' },
    { entity: '&nu;', name: 'nu', code: '957' },
    { entity: '&xi;', name: 'xi', code: '958' },
    { entity: '&omicron;', name: 'omicron', code: '959' },
    { entity: '&pi;', name: 'pi', code: '960' },
    { entity: '&rho;', name: 'rho', code: '961' },
    { entity: '&sigmaf;', name: 'sigmaf', code: '962' },
    { entity: '&sigma;', name: 'sigma', code: '963' },
    { entity: '&tau;', name: 'tau', code: '964' },
    { entity: '&upsilon;', name: 'upsilon', code: '965' },
    { entity: '&phi;', name: 'phi', code: '966' },
    { entity: '&chi;', name: 'chi', code: '967' },
    { entity: '&psi;', name: 'psi', code: '968' },
    { entity: '&omega;', name: 'omega', code: '969' },
    { entity: '&infin;', name: 'Infinity', code: '8734' },
    { entity: '&radic;', name: 'Square root', code: '8730' },
    { entity: '&sum;', name: 'Sum', code: '8721' },
    { entity: '&prod;', name: 'Product', code: '8719' },
    { entity: '&int;', name: 'Integral', code: '8747' },
    { entity: '&there4;', name: 'Therefore', code: '8756' },
    { entity: '&sim;', name: 'Similar', code: '8764' },
    { entity: '&cong;', name: 'Congruent', code: '8773' },
    { entity: '&asymp;', name: 'Approx', code: '8776' },
    { entity: '&ne;', name: 'Not equal', code: '8800' },
    { entity: '&equiv;', name: 'Equivalent', code: '8801' },
    { entity: '&le;', name: 'Less or equal', code: '8804' },
    { entity: '&ge;', name: 'Greater or equal', code: '8805' },
    { entity: '&sub;', name: 'Subset', code: '8834' },
    { entity: '&sup;', name: 'Superset', code: '8835' },
    { entity: '&nsub;', name: 'Not subset', code: '8836' },
    { entity: '&sube;', name: 'Subset or equal', code: '8838' },
    { entity: '&supe;', name: 'Superset or equal', code: '8839' },
    { entity: '&oplus;', name: 'Circle plus', code: '8853' },
    { entity: '&otimes;', name: 'Circle times', code: '8855' },
    { entity: '&perp;', name: 'Perpendicular', code: '8869' },
    { entity: '&sdot;', name: 'Dot', code: '8901' },
    { entity: '&lceil;', name: 'Left ceiling', code: '8968' },
    { entity: '&rceil;', name: 'Right ceiling', code: '8969' },
    { entity: '&lfloor;', name: 'Left floor', code: '8970' },
    { entity: '&rfloor;', name: 'Right floor', code: '8971' },
    { entity: '&lang;', name: 'Left angle', code: '9001' },
    { entity: '&rang;', name: 'Right angle', code: '9002' },
    { entity: '&loz;', name: 'Lozenge', code: '9674' },
    { entity: '&spades;', name: 'Spades', code: '9824' },
    { entity: '&clubs;', name: 'Clubs', code: '9827' },
    { entity: '&hearts;', name: 'Hearts', code: '9829' },
    { entity: '&diams;', name: 'Diamonds', code: '9830' },
  ];

  // Filter data
  const filteredData = searchQuery 
    ? htmlEntities.filter(item =>
        ['entity', 'name', 'code'].some(key =>
          String(item[key]).toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : htmlEntities;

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
              onClick={() => onSort('entity')}
            >
              Entity {sortConfig.key === 'entity' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('name')}
            >
              Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th 
              className="px-4 py-3 text-left text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => onSort('code')}
            >
              Unicode {sortConfig.key === 'code' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
            </th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Preview</th>
            <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-300">Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((entity, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'}>
              <td className="px-4 py-2 text-gray-800 dark:text-white font-mono">{entity.entity}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{entity.name}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{entity.code}</td>
              <td className="px-4 py-2 text-gray-800 dark:text-white">{entity.entity}</td>
              <td className="px-4 py-2">
                <button
                  onClick={() => onCopy(entity.entity)}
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

export default HtmlEntitiesTable;
