import { useState, useRef, useEffect } from 'react';

function ColorPicker() {
  const [color, setColor] = useState({ r: 59, g: 130, b: 246, a: 1 });
  const [hue, setHue] = useState(217);
  const [saturation, setSaturation] = useState(76);
  const [lightness, setLightness] = useState(60);
  const [recentColors, setRecentColors] = useState([]);
  const [savedColors, setSavedColors] = useState([]);
  const [activeTab, setActiveTab] = useState('palettes');
  const [isDragging, setIsDragging] = useState(false);
  const [isHueDragging, setIsHueDragging] = useState(false);
  const [isAlphaDragging, setIsAlphaDragging] = useState(false);
  
  const [paletteColors, setPaletteColors] = useState([
    { r: 59, g: 130, b: 246, a: 1, locked: false },
    { r: 239, g: 68, b: 68, a: 1, locked: false },
    { r: 16, g: 185, b: 129, a: 1, locked: false },
    { r: 245, g: 158, b: 11, a: 1, locked: false },
    { r: 139, g: 92, b: 246, a: 1, locked: false },
  ]);
  const [gradientDirection, setGradientDirection] = useState(90);
  
  const spectrumRef = useRef(null);
  const hueRef = useRef(null);
  const alphaRef = useRef(null);

  useEffect(() => {
    const { r, g, b } = color;
    const hsl = rgbToHsl(r, g, b);
    setHue(hsl.h);
    setSaturation(hsl.s);
    setLightness(hsl.l);
  }, [color]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Space' && activeTab === 'palettes') {
        e.preventDefault();
        generateRandomPalette();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [activeTab, paletteColors]);

  const hex = rgbToHex(color.r, color.g, color.b);
  const rgba = `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a.toFixed(2)})`;
  const hsla = `hsla(${hue}, ${saturation}%, ${lightness}%, ${color.a.toFixed(2)})`;
  const cmyk = rgbToCmyk(color.r, color.g, color.b);
  const lab = rgbToLab(color.r, color.g, color.b);

  const handleSpectrumClick = (e) => {
    if (!spectrumRef.current) return;
    const rect = spectrumRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    
    const s = x * 100;
    const l = (1 - y) * 100;
    setSaturation(s);
    setLightness(l);
    
    const rgb = hslToRgb(hue, s, l);
    setColor({ ...color, r: rgb.r, g: rgb.g, b: rgb.b });
  };

  const handleHueClick = (e) => {
    if (!hueRef.current) return;
    const rect = hueRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newHue = x * 360;
    setHue(newHue);
    
    const rgb = hslToRgb(newHue, saturation, lightness);
    setColor({ ...color, r: rgb.r, g: rgb.g, b: rgb.b });
  };

  const handleAlphaClick = (e) => {
    if (!alphaRef.current) return;
    const rect = alphaRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setColor({ ...color, a: x });
  };

  const addToRecent = () => {
    const newColor = { ...color };
    setRecentColors(prev => {
      const filtered = prev.filter(c => 
        c.r !== newColor.r || c.g !== newColor.g || c.b !== newColor.b || c.a !== newColor.a
      );
      return [newColor, ...filtered].slice(0, 10);
    });
  };

  const saveColor = () => {
    const newColor = { ...color };
    setSavedColors(prev => {
      const filtered = prev.filter(c => 
        c.r !== newColor.r || c.g !== newColor.g || c.b !== newColor.b || c.a !== newColor.a
      );
      return [...filtered, newColor].slice(0, 20);
    });
  };

  const handleRgbChange = (channel, value) => {
    const num = Math.max(0, Math.min(255, parseInt(value) || 0));
    setColor({ ...color, [channel]: num });
  };

  const handleHslChange = (channel, value) => {
    const num = Math.max(0, Math.min(channel === 'h' ? 360 : 100, parseFloat(value) || 0));
    if (channel === 'h') setHue(num);
    else if (channel === 's') setSaturation(num);
    else setLightness(num);
    
    const rgb = hslToRgb(channel === 'h' ? num : hue, channel === 's' ? num : saturation, channel === 'l' ? num : lightness);
    setColor({ ...color, r: rgb.r, g: rgb.g, b: rgb.b });
  };

  const handleCmykChange = (channel, value) => {
    const num = Math.max(0, Math.min(100, parseFloat(value) || 0));
    const newCmyk = { ...cmyk, [channel]: num };
    const rgb = cmykToRgb(newCmyk.c, newCmyk.m, newCmyk.y, newCmyk.k);
    setColor({ ...color, r: rgb.r, g: rgb.g, b: rgb.b });
  };

  const handleLabChange = (channel, value) => {
    const num = parseFloat(value) || 0;
    const newLab = { ...lab, [channel]: num };
    const rgb = labToRgb(newLab.l, newLab.a, newLab.b);
    setColor({ ...color, r: rgb.r, g: rgb.g, b: rgb.b });
  };

  const handleHexChange = (value) => {
    let hexValue = value.replace('#', '');
    if (hexValue.length === 3) {
      hexValue = hexValue.split('').map(c => c + c).join('');
    }
    if (hexValue.length === 6) {
      const r = parseInt(hexValue.substring(0, 2), 16);
      const g = parseInt(hexValue.substring(2, 4), 16);
      const b = parseInt(hexValue.substring(4, 6), 16);
      if (!isNaN(r) && !isNaN(g) && !isNaN(b)) {
        setColor({ ...color, r, g, b });
      }
    }
  };

  const handleEyeDropper = async () => {
    if ('EyeDropper' in window) {
      try {
        const eyeDropper = new window.EyeDropper();
        const result = await eyeDropper.open();
        const hex = result.sRGBHex;
        const r = parseInt(hex.substring(1, 3), 16);
        const g = parseInt(hex.substring(3, 5), 16);
        const b = parseInt(hex.substring(5, 7), 16);
        setColor({ ...color, r, g, b });
        addToRecent();
      } catch (e) {
        console.error('EyeDropper cancelled or failed:', e);
      }
    } else {
      alert('EyeDropper API is not supported in this browser. Please use Chrome, Edge, or another Chromium-based browser.');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    addToRecent();
  };

  const getHarmonyColors = () => {
    const complementary = hslToRgb((hue + 180) % 360, saturation, lightness);
    const analogous1 = hslToRgb((hue + 30) % 360, saturation, lightness);
    const analogous2 = hslToRgb((hue - 30 + 360) % 360, saturation, lightness);
    const triadic1 = hslToRgb((hue + 120) % 360, saturation, lightness);
    const triadic2 = hslToRgb((hue + 240) % 360, saturation, lightness);
    const split1 = hslToRgb((hue + 150) % 360, saturation, lightness);
    const split2 = hslToRgb((hue - 150 + 360) % 360, saturation, lightness);
    
    return { complementary, analogous1, analogous2, triadic1, triadic2, split1, split2 };
  };

  const harmony = getHarmonyColors();

  const colorPalettes = {
    'Material Design': [
      { name: 'Red', colors: ['#F44336', '#E53935', '#D32F2F', '#C62828', '#B71C1C'] },
      { name: 'Pink', colors: ['#E91E63', '#D81B60', '#C2185B', '#AD1457', '#880E4F'] },
      { name: 'Purple', colors: ['#9C27B0', '#8E24AA', '#7B1FA2', '#6A1B9A', '#4A148C'] },
      { name: 'Deep Purple', colors: ['#673AB7', '#5E35B1', '#512DA8', '#4527A0', '#311B92'] },
      { name: 'Indigo', colors: ['#3F51B5', '#3949AB', '#303F9F', '#283593', '#1A237E'] },
      { name: 'Blue', colors: ['#2196F3', '#1E88E5', '#1976D2', '#1565C0', '#0D47A1'] },
      { name: 'Light Blue', colors: ['#03A9F4', '#039BE5', '#0288D1', '#0277BD', '#01579B'] },
      { name: 'Cyan', colors: ['#00BCD4', '#00ACC1', '#0097A7', '#00838F', '#006064'] },
      { name: 'Teal', colors: ['#009688', '#00897B', '#00796B', '#00695C', '#004D40'] },
      { name: 'Green', colors: ['#4CAF50', '#43A047', '#388E3C', '#2E7D32', '#1B5E20'] },
    ],
    'Tailwind CSS': [
      { name: 'Gray', colors: ['#F3F4F6', '#E5E7EB', '#D1D5DB', '#9CA3AF', '#6B7280', '#4B5563', '#374151', '#1F2937', '#111827'] },
      { name: 'Red', colors: ['#FEE2E2', '#FECACA', '#FCA5A5', '#F87171', '#EF4444', '#DC2626', '#B91C1C', '#991B1B', '#7F1D1D'] },
      { name: 'Orange', colors: ['#FFEDD5', '#FED7AA', '#FDBA74', '#FB923C', '#F97316', '#EA580C', '#C2410C', '#9A3412', '#7C2D12'] },
      { name: 'Amber', colors: ['#FEF3C7', '#FDE68A', '#FCD34D', '#FBBF24', '#F59E0B', '#D97706', '#B45309', '#92400E', '#78350F'] },
      { name: 'Yellow', colors: ['#FEF9C3', '#FEF08A', '#FDE047', '#FACC15', '#EAB308', '#CA8A04', '#A16207', '#854D0E', '#713F12'] },
      { name: 'Lime', colors: ['#ECFCCB', '#D9F99D', '#BEF264', '#A3E635', '#84CC16', '#65A30D', '#4D7C0F', '#3F6212', '#365314'] },
      { name: 'Green', colors: ['#DCFCE7', '#BBF7D0', '#86EFAC', '#4ADE80', '#22C55E', '#16A34A', '#15803D', '#166534', '#14532D'] },
      { name: 'Emerald', colors: ['#D1FAE5', '#A7F3D0', '#6EE7B7', '#34D399', '#10B981', '#059669', '#047857', '#065F46', '#064E3B'] },
      { name: 'Teal', colors: ['#CCFBF1', '#99F6E4', '#5EEAD4', '#2DD4BF', '#14B8A6', '#0D9488', '#0F766E', '#115E59', '#134E4A'] },
      { name: 'Cyan', colors: ['#CFFAFE', '#A5F3FC', '#67E8F9', '#22D3EE', '#06B6D4', '#0891B2', '#0E7490', '#155E75', '#164E63'] },
    ],
    'Pastel': [
      { name: 'Soft Pink', colors: ['#FFB7B2', '#FF9EAA', '#FFDAC1', '#E2F0CB', '#B5EAD7', '#C7CEEA'] },
      { name: 'Mint', colors: ['#98FF98', '#00FA9A', '#7FFFD4', '#40E0D0', '#48D1CC', '#00CED1'] },
      { name: 'Lavender', colors: ['#E6E6FA', '#D8BFD8', '#DDA0DD', '#EE82EE', '#DA70D6', '#BA55D3'] },
      { name: 'Peach', colors: ['#FFDAB9', '#FFE4B5', '#FFE4C4', '#FFDEAD', '#FFC0CB', '#FFB6C1'] },
      { name: 'Sky', colors: ['#87CEEB', '#B0E0E6', '#ADD8E6', '#AFEEEE', '#E0FFFF', '#F0FFFF'] },
      { name: 'Butter', colors: ['#FFFACD', '#FAFAD2', '#FFFFE0', '#FFF8DC', '#FFF5EE', '#F5F5DC'] },
    ],
    'Neon': [
      { name: 'Neon Pink', colors: ['#FF00FF', '#FF1493', '#FF69B4', '#FF00CC', '#FF33CC', '#FF66CC'] },
      { name: 'Neon Blue', colors: ['#00FFFF', '#00BFFF', '#1E90FF', '#00CED1', '#40E0D0', '#48D1CC'] },
      { name: 'Neon Green', colors: ['#00FF00', '#32CD32', '#7FFF00', '#00FA9A', '#00FF7F', '#66FF66'] },
      { name: 'Neon Yellow', colors: ['#FFFF00', '#FFD700', '#FFEA00', '#FFEF00', '#FFF700', '#FFFB00'] },
      { name: 'Neon Orange', colors: ['#FF4500', '#FF6347', '#FF7F50', '#FFA500', '#FF8C00', '#FF7F00'] },
      { name: 'Neon Purple', colors: ['#9400D3', '#8A2BE2', '#9932CC', '#BA55D3', '#8B008B', '#800080'] },
    ],
    'Grayscale': [
      { name: 'White to Black', colors: ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#BDBDBD', '#9E9E9E', '#757575', '#616161', '#424242', '#212121', '#000000'] },
      { name: 'Warm Grays', colors: ['#FAFAFA', '#F5F5F0', '#EDEDED', '#D4D4D4', '#A3A3A3', '#737373', '#525252', '#404040', '#262626', '#171717'] },
      { name: 'Cool Grays', colors: ['#FAFAFA', '#F0F0F5', '#E8E8ED', '#D0D0D8', '#A0A0A8', '#707078', '#505058', '#383840', '#202028', '#101018'] },
    ],
  };

  const handlePaletteColorClick = (hexColor) => {
    const r = parseInt(hexColor.substring(1, 3), 16);
    const g = parseInt(hexColor.substring(3, 5), 16);
    const b = parseInt(hexColor.substring(5, 7), 16);
    setColor({ ...color, r, g, b });
  };

  const generateRandomColor = () => {
    return {
      r: Math.floor(Math.random() * 256),
      g: Math.floor(Math.random() * 256),
      b: Math.floor(Math.random() * 256),
      a: 1,
      locked: false,
    };
  };

  const generateRandomPalette = () => {
    setPaletteColors(prev => prev.map(c => c.locked ? c : generateRandomColor()));
  };

  const toggleLock = (index) => {
    setPaletteColors(prev => {
      const newPalette = [...prev];
      newPalette[index] = { ...newPalette[index], locked: !newPalette[index].locked };
      return newPalette;
    });
  };

  const updatePaletteColor = (index, newColor) => {
    setPaletteColors(prev => {
      const newPalette = [...prev];
      newPalette[index] = { ...newPalette[index], ...newColor };
      return newPalette;
    });
  };

  const getGradientCSS = () => {
    const colors = paletteColors.map(c => `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})`);
    return `linear-gradient(${gradientDirection}deg, ${colors.join(', ')})`;
  };

  const exportPalette = () => {
    const colors = paletteColors.map(c => rgbToHex(c.r, c.g, c.b));
    const css = getGradientCSS();
    const exportData = {
      colors,
      gradient: css,
      hex: colors.join('\n'),
      cssArray: colors.map(c => `'${c}'`).join(', '),
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'color-palette.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Advanced Color Picker
          </h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Color Spectrum
                </label>
                <div
                  ref={spectrumRef}
                  className="relative w-full h-48 rounded-lg cursor-pointer border-2 border-gray-300 dark:border-gray-600"
                  style={{
                    background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${hue}, 100%, 50%)`
                  }}
                  onMouseDown={(e) => { setIsDragging(true); handleSpectrumClick(e); }}
                  onMouseMove={isDragging ? handleSpectrumClick : undefined}
                  onMouseUp={() => setIsDragging(false)}
                  onMouseLeave={() => setIsDragging(false)}
                >
                  <div
                    className="absolute w-4 h-4 rounded-full border-2 border-white shadow transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    style={{
                      left: `${saturation}%`,
                      top: `${100 - lightness}%`,
                      backgroundColor: `rgb(${color.r}, ${color.g}, ${color.b})`
                    }}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Hue
                </label>
                <div
                  ref={hueRef}
                  className="relative w-full h-8 rounded-lg cursor-pointer border-2 border-gray-300 dark:border-gray-600"
                  style={{
                    background: 'linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)'
                  }}
                  onMouseDown={(e) => { setIsHueDragging(true); handleHueClick(e); }}
                  onMouseMove={isHueDragging ? handleHueClick : undefined}
                  onMouseUp={() => setIsHueDragging(false)}
                  onMouseLeave={() => setIsHueDragging(false)}
                >
                  <div
                    className="absolute w-4 h-8 rounded border-2 border-white shadow transform -translate-x-1/2 pointer-events-none"
                    style={{
                      left: `${(hue / 360) * 100}%`,
                      backgroundColor: `hsl(${hue}, 100%, 50%)`
                    }}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Alpha
                </label>
                <div
                  ref={alphaRef}
                  className="relative w-full h-8 rounded-lg cursor-pointer border-2 border-gray-300 dark:border-gray-600"
                  style={{
                    background: `linear-gradient(to right, transparent, rgb(${color.r}, ${color.g}, ${color.b})), 
                             repeating-conic-gradient(#808080 0% 25%, #fff 0% 50%) 50% / 16px 16px`
                  }}
                  onMouseDown={(e) => { setIsAlphaDragging(true); handleAlphaClick(e); }}
                  onMouseMove={isAlphaDragging ? handleAlphaClick : undefined}
                  onMouseUp={() => setIsAlphaDragging(false)}
                  onMouseLeave={() => setIsAlphaDragging(false)}
                >
                  <div
                    className="absolute w-4 h-8 rounded border-2 border-white shadow transform -translate-x-1/2 pointer-events-none"
                    style={{
                      left: `${color.a * 100}%`,
                      backgroundColor: `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`
                    }}
                  />
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                <button
                  onClick={handleEyeDropper}
                  className="flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-medium"
                >
                  🎨 Eyedropper
                </button>
                <button
                  onClick={addToRecent}
                  className="flex-1 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium"
                >
                  Add to Recent
                </button>
                <button
                  onClick={saveColor}
                  className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium"
                >
                  Save Color
                </button>
              </div>
            </div>

            <div>
              <div className="mb-4">
                <div className="flex gap-2 mb-2 flex-wrap">
                  {['rgb', 'hsl', 'cmyk', 'lab', 'hex', 'palettes'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1 rounded font-medium text-sm ${
                        activeTab === tab
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {tab.toUpperCase()}
                    </button>
                  ))}
                </div>

                {activeTab === 'rgb' && (
                  <div className="space-y-2">
                    {['r', 'g', 'b'].map(channel => (
                      <div key={channel} className="flex items-center gap-2">
                        <span className="w-8 font-bold text-gray-700 dark:text-gray-300">{channel.toUpperCase()}</span>
                        <input
                          type="number"
                          min="0"
                          max="255"
                          value={color[channel]}
                          onChange={(e) => handleRgbChange(channel, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                        <input
                          type="range"
                          min="0"
                          max="255"
                          value={color[channel]}
                          onChange={(e) => handleRgbChange(channel, e.target.value)}
                          className="w-24"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'hsl' && (
                  <div className="space-y-2">
                    {[
                      { key: 'h', label: 'H', max: 360, unit: '°' },
                      { key: 's', label: 'S', max: 100, unit: '%' },
                      { key: 'l', label: 'L', max: 100, unit: '%' }
                    ].map(({ key, label, max, unit }) => (
                      <div key={key} className="flex items-center gap-2">
                        <span className="w-8 font-bold text-gray-700 dark:text-gray-300">{label}</span>
                        <input
                          type="number"
                          min="0"
                          max={max}
                          value={Math.round(key === 'h' ? hue : key === 's' ? saturation : lightness)}
                          onChange={(e) => handleHslChange(key, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                        <input
                          type="range"
                          min="0"
                          max={max}
                          value={key === 'h' ? hue : key === 's' ? saturation : lightness}
                          onChange={(e) => handleHslChange(key, e.target.value)}
                          className="w-24"
                        />
                        <span className="w-8 text-gray-700 dark:text-gray-300">{unit}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'cmyk' && (
                  <div className="space-y-2">
                    {['c', 'm', 'y', 'k'].map(channel => (
                      <div key={channel} className="flex items-center gap-2">
                        <span className="w-8 font-bold text-gray-700 dark:text-gray-300">{channel.toUpperCase()}</span>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={Math.round(cmyk[channel])}
                          onChange={(e) => handleCmykChange(channel, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={cmyk[channel]}
                          onChange={(e) => handleCmykChange(channel, e.target.value)}
                          className="w-24"
                        />
                        <span className="w-8 text-gray-700 dark:text-gray-300">%</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'lab' && (
                  <div className="space-y-2">
                    {[
                      { key: 'l', label: 'L', min: 0, max: 100 },
                      { key: 'a', label: 'A', min: -128, max: 127 },
                      { key: 'b', label: 'B', min: -128, max: 127 }
                    ].map(({ key, label, min, max }) => (
                      <div key={key} className="flex items-center gap-2">
                        <span className="w-8 font-bold text-gray-700 dark:text-gray-300">{label}</span>
                        <input
                          type="number"
                          min={min}
                          max={max}
                          value={Math.round(lab[key])}
                          onChange={(e) => handleLabChange(key, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                        <input
                          type="range"
                          min={min}
                          max={max}
                          value={lab[key]}
                          onChange={(e) => handleLabChange(key, e.target.value)}
                          className="w-24"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'hex' && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={hex}
                      onChange={(e) => handleHexChange(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white uppercase font-mono"
                      placeholder="#000000"
                    />
                    <button
                      onClick={() => copyToClipboard(hex)}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
                    >
                      Copy
                    </button>
                  </div>
                )}

                {activeTab === 'palettes' && (
                  <div className="space-y-6">
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4">
                      <h4 className="text-sm font-bold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
                        <span>🎨</span> Palette Generator (Press Spacebar)
                      </h4>
                      
                      <div className="flex gap-2 mb-4">
                        {paletteColors.map((c, index) => (
                          <div key={index} className="flex-1 relative group">
                            <div
                              className="w-full h-24 rounded-lg cursor-pointer border-2 border-gray-300 dark:border-gray-600 transition-all hover:scale-105 hover:shadow-lg"
                              style={{ backgroundColor: `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` }}
                              onClick={() => setColor({ r: c.r, g: c.g, b: c.b, a: c.a })}
                            />
                            <button
                              onClick={(e) => { e.stopPropagation(); toggleLock(index); }}
                              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white dark:bg-gray-800 shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              {c.locked ? '🔒' : '🔓'}
                            </button>
                            <p className="text-xs text-center mt-1 font-mono text-gray-600 dark:text-gray-400">
                              {rgbToHex(c.r, c.g, c.b)}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2 mb-4">
                        <button
                          onClick={generateRandomPalette}
                          className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 font-medium transition-all"
                        >
                          🎲 Generate (Space)
                        </button>
                        <button
                          onClick={exportPalette}
                          className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 font-medium transition-all"
                        >
                          📥 Export
                        </button>
                      </div>

                      <div className="mb-4">
                        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Gradient Preview
                        </label>
                        <div
                          className="w-full h-16 rounded-lg border-2 border-gray-300 dark:border-gray-600"
                          style={{ background: getGradientCSS() }}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Gradient Direction: {gradientDirection}°
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="360"
                          value={gradientDirection}
                          onChange={(e) => setGradientDirection(parseInt(e.target.value))}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Predefined Palettes</h4>
                      {Object.entries(colorPalettes).map(([paletteName, paletteColors]) => (
                        <div key={paletteName}>
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{paletteName}</h4>
                          <div className="space-y-2">
                            {paletteColors.map((colorGroup) => (
                              <div key={colorGroup.name}>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{colorGroup.name}</p>
                                <div className="flex gap-1 flex-wrap">
                                  {colorGroup.colors.map((hexColor) => (
                                    <div
                                      key={hexColor}
                                      className="w-8 h-8 rounded cursor-pointer hover:scale-110 transition-transform border border-gray-300 dark:border-gray-600"
                                      style={{ backgroundColor: hexColor }}
                                      onClick={() => handlePaletteColorClick(hexColor)}
                                      title={hexColor}
                                    />
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                <button
                  onClick={() => copyToClipboard(rgba)}
                  className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 text-sm"
                >
                  Copy RGBA
                </button>
                <button
                  onClick={() => copyToClipboard(hsla)}
                  className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 text-sm"
                >
                  Copy HSLA
                </button>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg mb-4">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Color Preview</h3>
                <div className="flex gap-4">
                  <div
                    className="w-20 h-20 rounded-lg border-2 border-gray-300 dark:border-gray-600"
                    style={{ backgroundColor: rgba }}
                  />
                  <div className="space-y-1 text-xs text-gray-700 dark:text-gray-300">
                    <p><strong>HEX:</strong> {hex}</p>
                    <p><strong>RGBA:</strong> {rgba}</p>
                    <p><strong>HSLA:</strong> {hsla}</p>
                    <p><strong>CMYK:</strong> {Math.round(cmyk.c)}%, {Math.round(cmyk.m)}%, {Math.round(cmyk.y)}%, {Math.round(cmyk.k)}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Color Harmony</h3>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              <div className="text-center">
                <div className="w-full h-12 rounded-lg border-2 border-gray-300 dark:border-gray-600 mb-1" style={{ backgroundColor: `rgb(${harmony.complementary.r}, ${harmony.complementary.g}, ${harmony.complementary.b})` }} />
                <span className="text-xs text-gray-700 dark:text-gray-300">Complementary</span>
              </div>
              <div className="text-center">
                <div className="w-full h-12 rounded-lg border-2 border-gray-300 dark:border-gray-600 mb-1" style={{ backgroundColor: `rgb(${harmony.analogous1.r}, ${harmony.analogous1.g}, ${harmony.analogous1.b})` }} />
                <span className="text-xs text-gray-700 dark:text-gray-300">Analogous +30°</span>
              </div>
              <div className="text-center">
                <div className="w-full h-12 rounded-lg border-2 border-gray-300 dark:border-gray-600 mb-1" style={{ backgroundColor: `rgb(${harmony.analogous2.r}, ${harmony.analogous2.g}, ${harmony.analogous2.b})` }} />
                <span className="text-xs text-gray-700 dark:text-gray-300">Analogous -30°</span>
              </div>
              <div className="text-center">
                <div className="w-full h-12 rounded-lg border-2 border-gray-300 dark:border-gray-600 mb-1" style={{ backgroundColor: `rgb(${harmony.triadic1.r}, ${harmony.triadic1.g}, ${harmony.triadic1.b})` }} />
                <span className="text-xs text-gray-700 dark:text-gray-300">Triadic +120°</span>
              </div>
              <div className="text-center">
                <div className="w-full h-12 rounded-lg border-2 border-gray-300 dark:border-gray-600 mb-1" style={{ backgroundColor: `rgb(${harmony.triadic2.r}, ${harmony.triadic2.g}, ${harmony.triadic2.b})` }} />
                <span className="text-xs text-gray-700 dark:text-gray-300">Triadic +240°</span>
              </div>
              <div className="text-center">
                <div className="w-full h-12 rounded-lg border-2 border-gray-300 dark:border-gray-600 mb-1" style={{ backgroundColor: `rgb(${harmony.split1.r}, ${harmony.split1.g}, ${harmony.split1.b})` }} />
                <span className="text-xs text-gray-700 dark:text-gray-300">Split +150°</span>
              </div>
              <div className="text-center">
                <div className="w-full h-12 rounded-lg border-2 border-gray-300 dark:border-gray-600 mb-1" style={{ backgroundColor: `rgb(${harmony.split2.r}, ${harmony.split2.g}, ${harmony.split2.b})` }} />
                <span className="text-xs text-gray-700 dark:text-gray-300">Split -150°</span>
              </div>
            </div>
          </div>

          {recentColors.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Recent Colors</h3>
              <div className="flex flex-wrap gap-2">
                {recentColors.map((c, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-lg border-2 border-gray-300 dark:border-gray-600 cursor-pointer hover:scale-110 transition-transform"
                    style={{ backgroundColor: `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` }}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
            </div>
          )}

          {savedColors.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Saved Colors</h3>
              <div className="flex flex-wrap gap-2">
                {savedColors.map((c, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-lg border-2 border-gray-300 dark:border-gray-600 cursor-pointer hover:scale-110 transition-transform"
                    style={{ backgroundColor: `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})` }}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToRgb(h, s, l) {
  h /= 360; s /= 100; l /= 100;
  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
}

function rgbToCmyk(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const k = 1 - Math.max(r, g, b);
  const c = k === 1 ? 0 : (1 - r - k) / (1 - k);
  const m = k === 1 ? 0 : (1 - g - k) / (1 - k);
  const y = k === 1 ? 0 : (1 - b - k) / (1 - k);
  return { c: c * 100, m: m * 100, y: y * 100, k: k * 100 };
}

function cmykToRgb(c, m, y, k) {
  c /= 100; m /= 100; y /= 100; k /= 100;
  const r = 255 * (1 - c) * (1 - k);
  const g = 255 * (1 - m) * (1 - k);
  const b = 255 * (1 - y) * (1 - k);
  return { r: Math.round(r), g: Math.round(g), b: Math.round(b) };
}

function rgbToLab(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  r = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92;
  g = g > 0.04045 ? Math.pow((g + 0.055) / 1.055, 2.4) : g / 12.92;
  b = b > 0.04045 ? Math.pow((b + 0.055) / 1.055, 2.4) : b / 12.92;
  
  r *= 100; g *= 100; b *= 100;
  
  const x = 0.4124 * r + 0.3576 * g + 0.1805 * b;
  const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const z = 0.0193 * r + 0.1192 * g + 0.9505 * b;
  
  const xn = 95.047; const yn = 100; const zn = 108.883;
  
  const fx = x / xn; const fy = y / yn; const fz = z / zn;
  
  const epsilon = 0.008856;
  const kappa = 903.3;
  
  const fx3 = Math.pow(fx, 1/3);
  const fy3 = Math.pow(fy, 1/3);
  const fz3 = Math.pow(fz, 1/3);
  
  const l = fy > epsilon ? 116 * fy3 - 16 : kappa * fy;
  const a = 500 * (fx3 - fy3);
  const b_val = 200 * (fy3 - fz3);
  
  return { l, a, b: b_val };
}

function labToRgb(l, a, b) {
  const fy = (l + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;
  
  const epsilon = 0.008856;
  const kappa = 903.3;
  
  const fx3 = Math.pow(fx, 3);
  const fy3 = Math.pow(fy, 3);
  const fz3 = Math.pow(fz, 3);
  
  const xr = fx3 > epsilon ? fx3 : (116 * fx - 16) / kappa;
  const yr = fy3 > epsilon ? fy3 : (116 * fy - 16) / kappa;
  const zr = fz3 > epsilon ? fz3 : (116 * fz - 16) / kappa;
  
  const xn = 95.047; const yn = 100; const zn = 108.883;
  
  let x = xr * xn; let y = yr * yn; let z = zr * zn;
  
  x /= 100; y /= 100; z /= 100;
  
  let r = x * 3.2406 + y * -1.5372 + z * -0.4986;
  let g = x * -0.9689 + y * 1.8758 + z * 0.0415;
  let b_val = x * 0.0557 + y * -0.2040 + z * 1.0570;
  
  r = r > 0.0031308 ? 1.055 * Math.pow(r, 1/2.4) - 0.055 : 12.92 * r;
  g = g > 0.0031308 ? 1.055 * Math.pow(g, 1/2.4) - 0.055 : 12.92 * g;
  b_val = b_val > 0.0031308 ? 1.055 * Math.pow(b_val, 1/2.4) - 0.055 : 12.92 * b_val;
  
  return { 
    r: Math.max(0, Math.min(255, Math.round(r * 255))),
    g: Math.max(0, Math.min(255, Math.round(g * 255))),
    b: Math.max(0, Math.min(255, Math.round(b_val * 255)))
  };
}

export default ColorPicker;
