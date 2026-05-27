import { useState, useEffect } from 'react';

function WorldClock() {
  const [times, setTimes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [localTimezone, setLocalTimezone] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const allTimezones = [
    // North America
    { name: 'New York (USA)', timezone: 'America/New_York' },
    { name: 'Los Angeles (USA)', timezone: 'America/Los_Angeles' },
    { name: 'Chicago (USA)', timezone: 'America/Chicago' },
    { name: 'Houston (USA)', timezone: 'America/Chicago' },
    { name: 'Phoenix (USA)', timezone: 'America/Phoenix' },
    { name: 'Denver (USA)', timezone: 'America/Denver' },
    { name: 'Seattle (USA)', timezone: 'America/Los_Angeles' },
    { name: 'Miami (USA)', timezone: 'America/New_York' },
    { name: 'Boston (USA)', timezone: 'America/New_York' },
    { name: 'Atlanta (USA)', timezone: 'America/New_York' },
    { name: 'Dallas (USA)', timezone: 'America/Chicago' },
    { name: 'San Francisco (USA)', timezone: 'America/Los_Angeles' },
    { name: 'Toronto (Canada)', timezone: 'America/Toronto' },
    { name: 'Vancouver (Canada)', timezone: 'America/Vancouver' },
    { name: 'Montreal (Canada)', timezone: 'America/Toronto' },
    { name: 'Calgary (Canada)', timezone: 'America/Edmonton' },
    { name: 'Mexico City (Mexico)', timezone: 'America/Mexico_City' },
    { name: 'Guadalajara (Mexico)', timezone: 'America/Mexico_City' },
    { name: 'Cancun (Mexico)', timezone: 'America/Cancun' },
    { name: 'Havana (Cuba)', timezone: 'America/Havana' },
    { name: 'Santo Domingo (Dominican Republic)', timezone: 'America/Santo_Domingo' },
    { name: 'San Jose (Costa Rica)', timezone: 'America/Costa_Rica' },
    { name: 'Panama City (Panama)', timezone: 'America/Panama' },
    { name: 'Kingston (Jamaica)', timezone: 'America/Jamaica' },
    { name: 'Nassau (Bahamas)', timezone: 'America/Nassau' },
    
    // South America
    { name: 'Sao Paulo (Brazil)', timezone: 'America/Sao_Paulo' },
    { name: 'Rio de Janeiro (Brazil)', timezone: 'America/Sao_Paulo' },
    { name: 'Brasilia (Brazil)', timezone: 'America/Sao_Paulo' },
    { name: 'Buenos Aires (Argentina)', timezone: 'America/Argentina/Buenos_Aires' },
    { name: 'Cordoba (Argentina)', timezone: 'America/Argentina/Cordoba' },
    { name: 'Santiago (Chile)', timezone: 'America/Santiago' },
    { name: 'Lima (Peru)', timezone: 'America/Lima' },
    { name: 'Bogota (Colombia)', timezone: 'America/Bogota' },
    { name: 'Medellin (Colombia)', timezone: 'America/Bogota' },
    { name: 'Caracas (Venezuela)', timezone: 'America/Caracas' },
    { name: 'Quito (Ecuador)', timezone: 'America/Guayaquil' },
    { name: 'La Paz (Bolivia)', timezone: 'America/La_Paz' },
    { name: 'Sucre (Bolivia)', timezone: 'America/La_Paz' },
    { name: 'Asuncion (Paraguay)', timezone: 'America/Asuncion' },
    { name: 'Montevideo (Uruguay)', timezone: 'America/Montevideo' },
    { name: 'Georgetown (Guyana)', timezone: 'America/Guyana' },
    { name: 'Paramaribo (Suriname)', timezone: 'America/Paramaribo' },
    { name: 'Cayenne (French Guiana)', timezone: 'America/Cayenne' },
    
    // Europe
    { name: 'London (UK)', timezone: 'Europe/London' },
    { name: 'Paris (France)', timezone: 'Europe/Paris' },
    { name: 'Berlin (Germany)', timezone: 'Europe/Berlin' },
    { name: 'Munich (Germany)', timezone: 'Europe/Berlin' },
    { name: 'Rome (Italy)', timezone: 'Europe/Rome' },
    { name: 'Milan (Italy)', timezone: 'Europe/Rome' },
    { name: 'Madrid (Spain)', timezone: 'Europe/Madrid' },
    { name: 'Barcelona (Spain)', timezone: 'Europe/Madrid' },
    { name: 'Amsterdam (Netherlands)', timezone: 'Europe/Amsterdam' },
    { name: 'Brussels (Belgium)', timezone: 'Europe/Brussels' },
    { name: 'Vienna (Austria)', timezone: 'Europe/Vienna' },
    { name: 'Zurich (Switzerland)', timezone: 'Europe/Zurich' },
    { name: 'Geneva (Switzerland)', timezone: 'Europe/Zurich' },
    { name: 'Stockholm (Sweden)', timezone: 'Europe/Stockholm' },
    { name: 'Oslo (Norway)', timezone: 'Europe/Oslo' },
    { name: 'Copenhagen (Denmark)', timezone: 'Europe/Copenhagen' },
    { name: 'Helsinki (Finland)', timezone: 'Europe/Helsinki' },
    { name: 'Warsaw (Poland)', timezone: 'Europe/Warsaw' },
    { name: 'Prague (Czech Republic)', timezone: 'Europe/Prague' },
    { name: 'Budapest (Hungary)', timezone: 'Europe/Budapest' },
    { name: 'Athens (Greece)', timezone: 'Europe/Athens' },
    { name: 'Lisbon (Portugal)', timezone: 'Europe/Lisbon' },
    { name: 'Dublin (Ireland)', timezone: 'Europe/Dublin' },
    { name: 'Moscow (Russia)', timezone: 'Europe/Moscow' },
    { name: 'St. Petersburg (Russia)', timezone: 'Europe/Moscow' },
    { name: 'Kiev (Ukraine)', timezone: 'Europe/Kiev' },
    { name: 'Warsaw (Poland)', timezone: 'Europe/Warsaw' },
    { name: 'Bucharest (Romania)', timezone: 'Europe/Bucharest' },
    { name: 'Sofia (Bulgaria)', timezone: 'Europe/Sofia' },
    { name: 'Belgrade (Serbia)', timezone: 'Europe/Belgrade' },
    { name: 'Zagreb (Croatia)', timezone: 'Europe/Zagreb' },
    { name: 'Ljubljana (Slovenia)', timezone: 'Europe/Ljubljana' },
    { name: 'Bratislava (Slovakia)', timezone: 'Europe/Bratislava' },
    { name: 'Vilnius (Lithuania)', timezone: 'Europe/Vilnius' },
    { name: 'Riga (Latvia)', timezone: 'Europe/Riga' },
    { name: 'Tallinn (Estonia)', timezone: 'Europe/Tallinn' },
    { name: 'Reykjavik (Iceland)', timezone: 'Atlantic/Reykjavik' },
    
    // Asia
    { name: 'Tokyo (Japan)', timezone: 'Asia/Tokyo' },
    { name: 'Osaka (Japan)', timezone: 'Asia/Tokyo' },
    { name: 'Seoul (South Korea)', timezone: 'Asia/Seoul' },
    { name: 'Busan (South Korea)', timezone: 'Asia/Seoul' },
    { name: 'Beijing (China)', timezone: 'Asia/Shanghai' },
    { name: 'Shanghai (China)', timezone: 'Asia/Shanghai' },
    { name: 'Hong Kong (China)', timezone: 'Asia/Hong_Kong' },
    { name: 'Singapore', timezone: 'Asia/Singapore' },
    { name: 'Bangkok (Thailand)', timezone: 'Asia/Bangkok' },
    { name: 'Kuala Lumpur (Malaysia)', timezone: 'Asia/Kuala_Lumpur' },
    { name: 'Jakarta (Indonesia)', timezone: 'Asia/Jakarta' },
    { name: 'Bali (Indonesia)', timezone: 'Asia/Makassar' },
    { name: 'Manila (Philippines)', timezone: 'Asia/Manila' },
    { name: 'Ho Chi Minh City (Vietnam)', timezone: 'Asia/Ho_Chi_Minh' },
    { name: 'Hanoi (Vietnam)', timezone: 'Asia/Ho_Chi_Minh' },
    { name: 'Taipei (Taiwan)', timezone: 'Asia/Taipei' },
    { name: 'Mumbai (India)', timezone: 'Asia/Kolkata' },
    { name: 'Delhi (India)', timezone: 'Asia/Kolkata' },
    { name: 'Bangalore (India)', timezone: 'Asia/Kolkata' },
    { name: 'Kolkata (India)', timezone: 'Asia/Kolkata' },
    { name: 'Chennai (India)', timezone: 'Asia/Kolkata' },
    { name: 'Hyderabad (India)', timezone: 'Asia/Kolkata' },
    { name: 'Karachi (Pakistan)', timezone: 'Asia/Karachi' },
    { name: 'Lahore (Pakistan)', timezone: 'Asia/Karachi' },
    { name: 'Islamabad (Pakistan)', timezone: 'Asia/Karachi' },
    { name: 'Dhaka (Bangladesh)', timezone: 'Asia/Dhaka' },
    { name: 'Colombo (Sri Lanka)', timezone: 'Asia/Colombo' },
    { name: 'Kathmandu (Nepal)', timezone: 'Asia/Kathmandu' },
    { name: 'Yangon (Myanmar)', timezone: 'Asia/Yangon' },
    { name: 'Phnom Penh (Cambodia)', timezone: 'Asia/Phnom_Penh' },
    { name: 'Vientiane (Laos)', timezone: 'Asia/Vientiane' },
    { name: 'Ulaanbaatar (Mongolia)', timezone: 'Asia/Ulaanbaatar' },
    { name: 'Almaty (Kazakhstan)', timezone: 'Asia/Almaty' },
    { name: 'Astana (Kazakhstan)', timezone: 'Asia/Almaty' },
    { name: 'Tashkent (Uzbekistan)', timezone: 'Asia/Tashkent' },
    { name: 'Bishkek (Kyrgyzstan)', timezone: 'Asia/Bishkek' },
    { name: 'Dushanbe (Tajikistan)', timezone: 'Asia/Dushanbe' },
    { name: 'Ashgabat (Turkmenistan)', timezone: 'Asia/Ashgabat' },
    { name: 'Baku (Azerbaijan)', timezone: 'Asia/Baku' },
    { name: 'Tbilisi (Georgia)', timezone: 'Asia/Tbilisi' },
    { name: 'Yerevan (Armenia)', timezone: 'Asia/Yerevan' },
    { name: 'Dubai (UAE)', timezone: 'Asia/Dubai' },
    { name: 'Abu Dhabi (UAE)', timezone: 'Asia/Dubai' },
    { name: 'Riyadh (Saudi Arabia)', timezone: 'Asia/Riyadh' },
    { name: 'Jeddah (Saudi Arabia)', timezone: 'Asia/Riyadh' },
    { name: 'Doha (Qatar)', timezone: 'Asia/Qatar' },
    { name: 'Kuwait City (Kuwait)', timezone: 'Asia/Kuwait' },
    { name: 'Manama (Bahrain)', timezone: 'Asia/Bahrain' },
    { name: 'Muscat (Oman)', timezone: 'Asia/Muscat' },
    { name: 'Tehran (Iran)', timezone: 'Asia/Tehran' },
    { name: 'Baghdad (Iraq)', timezone: 'Asia/Baghdad' },
    { name: 'Jerusalem (Israel)', timezone: 'Asia/Jerusalem' },
    { name: 'Tel Aviv (Israel)', timezone: 'Asia/Jerusalem' },
    { name: 'Amman (Jordan)', timezone: 'Asia/Amman' },
    { name: 'Beirut (Lebanon)', timezone: 'Asia/Beirut' },
    { name: 'Damascus (Syria)', timezone: 'Asia/Damascus' },
    { name: 'Ankara (Turkey)', timezone: 'Europe/Istanbul' },
    { name: 'Istanbul (Turkey)', timezone: 'Europe/Istanbul' },
    { name: 'Izmir (Turkey)', timezone: 'Europe/Istanbul' },
    
    // Africa
    { name: 'Cairo (Egypt)', timezone: 'Africa/Cairo' },
    { name: 'Alexandria (Egypt)', timezone: 'Africa/Cairo' },
    { name: 'Lagos (Nigeria)', timezone: 'Africa/Lagos' },
    { name: 'Abuja (Nigeria)', timezone: 'Africa/Lagos' },
    { name: 'Johannesburg (South Africa)', timezone: 'Africa/Johannesburg' },
    { name: 'Cape Town (South Africa)', timezone: 'Africa/Johannesburg' },
    { name: 'Durban (South Africa)', timezone: 'Africa/Johannesburg' },
    { name: 'Nairobi (Kenya)', timezone: 'Africa/Nairobi' },
    { name: 'Mombasa (Kenya)', timezone: 'Africa/Nairobi' },
    { name: 'Casablanca (Morocco)', timezone: 'Africa/Casablanca' },
    { name: 'Rabat (Morocco)', timezone: 'Africa/Casablanca' },
    { name: 'Marrakech (Morocco)', timezone: 'Africa/Casablanca' },
    { name: 'Algiers (Algeria)', timezone: 'Africa/Algiers' },
    { name: 'Tunis (Tunisia)', timezone: 'Africa/Tunis' },
    { name: 'Tripoli (Libya)', timezone: 'Africa/Tripoli' },
    { name: 'Khartoum (Sudan)', timezone: 'Africa/Khartoum' },
    { name: 'Addis Ababa (Ethiopia)', timezone: 'Africa/Addis_Ababa' },
    { name: 'Dar es Salaam (Tanzania)', timezone: 'Africa/Dar_es_Salaam' },
    { name: 'Kampala (Uganda)', timezone: 'Africa/Kampala' },
    { name: 'Kigali (Rwanda)', timezone: 'Africa/Kigali' },
    { name: 'Bujumbura (Burundi)', timezone: 'Africa/Bujumbura' },
    { name: 'Kinshasa (DR Congo)', timezone: 'Africa/Kinshasa' },
    { name: 'Lubumbashi (DR Congo)', timezone: 'Africa/Lubumbashi' },
    { name: 'Luanda (Angola)', timezone: 'Africa/Luanda' },
    { name: 'Maputo (Mozambique)', timezone: 'Africa/Maputo' },
    { name: 'Harare (Zimbabwe)', timezone: 'Africa/Harare' },
    { name: 'Lusaka (Zambia)', timezone: 'Africa/Lusaka' },
    { name: 'Lilongwe (Malawi)', timezone: 'Africa/Blantyre' },
    { name: 'Gaborone (Botswana)', timezone: 'Africa/Gaborone' },
    { name: 'Windhoek (Namibia)', timezone: 'Africa/Windhoek' },
    { name: 'Maseru (Lesotho)', timezone: 'Africa/Maseru' },
    { name: 'Mbabane (Eswatini)', timezone: 'Africa/Mbabane' },
    { name: 'Antananarivo (Madagascar)', timezone: 'Indian/Antananarivo' },
    { name: 'Port Louis (Mauritius)', timezone: 'Indian/Mauritius' },
    { name: 'Victoria (Seychelles)', timezone: 'Indian/Mahe' },
    { name: 'Moroni (Comoros)', timezone: 'Indian/Comoro' },
    { name: 'Mamoudzou (Mayotte)', timezone: 'Indian/Mayotte' },
    { name: 'Saint-Denis (Reunion)', timezone: 'Indian/Reunion' },
    
    // Oceania
    { name: 'Sydney (Australia)', timezone: 'Australia/Sydney' },
    { name: 'Melbourne (Australia)', timezone: 'Australia/Melbourne' },
    { name: 'Brisbane (Australia)', timezone: 'Australia/Brisbane' },
    { name: 'Perth (Australia)', timezone: 'Australia/Perth' },
    { name: 'Adelaide (Australia)', timezone: 'Australia/Adelaide' },
    { name: 'Canberra (Australia)', timezone: 'Australia/Sydney' },
    { name: 'Gold Coast (Australia)', timezone: 'Australia/Brisbane' },
    { name: 'Auckland (New Zealand)', timezone: 'Pacific/Auckland' },
    { name: 'Wellington (New Zealand)', timezone: 'Pacific/Auckland' },
    { name: 'Christchurch (New Zealand)', timezone: 'Pacific/Christchurch' },
    { name: 'Suva (Fiji)', timezone: 'Pacific/Fiji' },
    { name: 'Port Vila (Vanuatu)', timezone: 'Pacific/Efate' },
    { name: 'Noumea (New Caledonia)', timezone: 'Pacific/Noumea' },
    { name: 'Port Moresby (Papua New Guinea)', timezone: 'Pacific/Port_Moresby' },
    { name: 'Honolulu (USA - Hawaii)', timezone: 'Pacific/Honolulu' },
    { name: 'Pago Pago (American Samoa)', timezone: 'Pacific/Pago_Pago' },
    { name: 'Apia (Samoa)', timezone: 'Pacific/Apia' },
    { name: 'Nuku alofa (Tonga)', timezone: 'Pacific/Tongatapu' },
    { name: 'Funafuti (Tuvalu)', timezone: 'Pacific/Funafuti' },
    { name: 'Tarawa (Kiribati)', timezone: 'Pacific/Tarawa' },
    { name: 'Majuro (Marshall Islands)', timezone: 'Pacific/Majuro' },
    { name: 'Palikir (Micronesia)', timezone: 'Pacific/Pohnpei' },
    { name: 'Koror (Palau)', timezone: 'Pacific/Palau' },
    { name: 'Saipan (Northern Mariana Islands)', timezone: 'Pacific/Saipan' },
    { name: 'Guam (USA)', timezone: 'Pacific/Guam' },
    { name: 'Rarotonga (Cook Islands)', timezone: 'Pacific/Rarotonga' },
    { name: 'Avarua (Cook Islands)', timezone: 'Pacific/Rarotonga' },
    { name: 'Papeete (French Polynesia)', timezone: 'Pacific/Tahiti' },
    { name: 'Noumea (New Caledonia)', timezone: 'Pacific/Noumea' },
    { name: 'Norfolk Island (Australia)', timezone: 'Pacific/Norfolk' },
    { name: 'Lord Howe Island (Australia)', timezone: 'Australia/Lord_Howe' },
    
    // Additional major cities
    { name: 'San Juan (Puerto Rico)', timezone: 'America/Puerto_Rico' },
    { name: 'Hamilton (Bermuda)', timezone: 'Atlantic/Bermuda' },
    { name: 'Stanley (Falkland Islands)', timezone: 'Atlantic/Stanley' },
    { name: 'St. Johns (Antigua and Barbuda)', timezone: 'America/Antigua' },
    { name: 'Bridgetown (Barbados)', timezone: 'America/Barbados' },
    { name: 'Castries (Saint Lucia)', timezone: 'America/St_Lucia' },
    { name: 'Roseau (Dominica)', timezone: 'America/Dominica' },
    { name: 'St. Georges (Grenada)', timezone: 'America/Grenada' },
    { name: 'Kingstown (Saint Vincent)', timezone: 'America/St_Vincent' },
    { name: 'Basseterre (Saint Kitts)', timezone: 'America/St_Kitts' },
    { name: 'Philipsburg (Sint Maarten)', timezone: 'America/Curacao' },
    { name: 'Gustavia (Saint Barthelemy)', timezone: 'America/Guadeloupe' },
    { name: 'Marigot (Saint Martin)', timezone: 'America/Guadeloupe' },
    { name: 'The Valley (Anguilla)', timezone: 'America/Anguilla' },
    { name: 'Road Town (British Virgin Islands)', timezone: 'America/Tortola' },
    { name: 'Charlotte Amalie (US Virgin Islands)', timezone: 'America/St_Thomas' },
  ];

  const [selectedCities, setSelectedCities] = useState([]);

  useEffect(() => {
    // Get user's local timezone
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setLocalTimezone(userTimezone);

    // Initialize with local timezone and default cities
    const localCity = { name: 'Local Time', timezone: userTimezone };
    setSelectedCities([localCity, ...allTimezones.slice(0, 7)]);
  }, []);

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const updatedTimes = selectedCities.map(city => ({
        ...city,
        time: now.toLocaleTimeString('en-US', { 
          timeZone: city.timezone, 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }),
        date: now.toLocaleDateString('en-US', { timeZone: city.timezone, month: 'short', day: 'numeric' })
      }));
      setTimes(updatedTimes);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, [selectedCities]);

  useEffect(() => {
    setHighlightedIndex(-1);
  }, [searchQuery]);

  const filteredTimezones = allTimezones.filter(city => 
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.timezone.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleCity = (city) => {
    if (selectedCities.find(c => c.timezone === city.timezone)) {
      setSelectedCities(selectedCities.filter(c => c.timezone !== city.timezone));
    } else {
      setSelectedCities([...selectedCities, city]);
    }
  };

  const handleKeyDown = (e) => {
    const filtered = filteredTimezones;
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex(prev => 
        prev < filtered.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex(prev => prev > 0 ? prev - 1 : -1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (highlightedIndex >= 0 && highlightedIndex < filtered.length) {
        toggleCity(filtered[highlightedIndex]);
        setSearchQuery('');
        setHighlightedIndex(-1);
      }
    } else if (e.key === 'Escape') {
      setSearchQuery('');
      setHighlightedIndex(-1);
    }
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-6">
            World Clock
          </h1>

          {/* Search and Add Cities */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Search and Add Cities
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setHighlightedIndex(-1);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search cities or time zones..."
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-3"
            />
            
            {searchQuery && (
              <div className="max-h-48 overflow-y-auto border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900">
                {filteredTimezones.map((city, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      toggleCity(city);
                      setSearchQuery('');
                      setHighlightedIndex(-1);
                    }}
                    className={`w-full px-4 py-2 text-left transition-colors flex justify-between items-center ${
                      index === highlightedIndex 
                        ? 'bg-blue-100 dark:bg-blue-900/50' 
                        : 'hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <span className="text-gray-800 dark:text-white">{city.name}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {selectedCities.find(c => c.timezone === city.timezone) ? '✓ Added' : '+ Add'}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clock Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {times.map((city, index) => (
              <div key={index} className={`p-4 rounded-lg text-center relative group ${city.name === 'Local Time' ? 'bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-200 dark:border-blue-700' : 'bg-gray-50 dark:bg-gray-700'}`}>
                {city.name !== 'Local Time' && (
                  <button
                    onClick={() => toggleCity(city)}
                    className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity text-lg"
                    title="Remove city"
                  >
                    ×
                  </button>
                )}
                <div className="text-lg font-semibold text-gray-800 dark:text-white">{city.name}</div>
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2 font-mono w-full">{city.time}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{city.date}</div>
              </div>
            ))}
          </div>

          {selectedCities.length === 0 && (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              No cities selected. Search and add cities above.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default WorldClock;
