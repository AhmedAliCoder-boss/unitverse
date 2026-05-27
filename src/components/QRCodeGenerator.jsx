import { useState, useEffect } from 'react';

function QRCodeGenerator() {
  const [text, setText] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [previewMetadata, setPreviewMetadata] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  // Auto-fetch metadata when URL is pasted/typed (WhatsApp-style preview)
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (isValidUrl(text)) {
        setPreviewLoading(true);
        setPreviewMetadata(null);
        const meta = await fetchMetadata(text);
        setPreviewMetadata(meta);
        setPreviewLoading(false);
      } else {
        setPreviewMetadata(null);
      }
    }, 500); // Debounce to avoid too many requests while typing

    return () => clearTimeout(timer);
  }, [text]);

  const fetchMetadata = async (url) => {
    if (!isValidUrl(url)) return null;
    
    try {
      const urlObj = new URL(url);
      
      // Try multiple CORS proxies
      const proxies = [
        `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
        `https://corsproxy.io/?${encodeURIComponent(url)}`,
      ];
      
      for (const proxyUrl of proxies) {
        try {
          const response = await fetch(proxyUrl);
          const data = await response.json();
          
          let htmlContent = '';
          if (data.contents) {
            htmlContent = data.contents;
          } else if (typeof data === 'string') {
            htmlContent = data;
          }
          
          if (htmlContent) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlContent, 'text/html');
            
            // Try multiple selectors for title
            const title = doc.querySelector('title')?.textContent ||
                         doc.querySelector('meta[property="og:title"]')?.content ||
                         doc.querySelector('h1')?.textContent ||
                         urlObj.hostname;
            
            // Try multiple selectors for description
            const description = doc.querySelector('meta[name="description"]')?.content ||
                               doc.querySelector('meta[property="og:description"]')?.content ||
                               '';
            
            // Get favicon
            const favicon = doc.querySelector('link[rel="icon"]')?.href || 
                            doc.querySelector('link[rel="shortcut icon"]')?.href || 
                            `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=64`;
            
            console.log('Metadata extracted:', { title, description, domain: urlObj.hostname });
            
            return {
              title: title.trim(),
              description: description.trim(),
              favicon,
              domain: urlObj.hostname,
              url: url
            };
          }
        } catch (proxyErr) {
          console.error('Proxy failed:', proxyErr);
          continue;
        }
      }
    } catch (err) {
      console.error('Error fetching metadata:', err);
    }
    
    // Return basic metadata as fallback
    try {
      const urlObj = new URL(url);
      return {
        title: urlObj.hostname,
        description: '',
        favicon: `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=64`,
        domain: urlObj.hostname,
        url: url
      };
    } catch (e) {
      return null;
    }
  };

  const generateQR = async () => {
    if (!text) {
      setError('Please enter text or URL');
      return;
    }
    
    setError('');
    setLoading(true);
    setMetadata(null);
    
    try {
      // Fetch metadata if it's a URL
      let meta = null;
      if (isValidUrl(text)) {
        meta = await fetchMetadata(text);
        console.log('Metadata fetched:', meta); // Debug log
        setMetadata(meta);
      }
      
      // Generate QR code with overlay
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}`;
      
      // Create canvas to overlay text on QR code
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 400;
      canvas.height = meta ? 500 : 300;
      
      // Draw white background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Load and draw QR code
      const qrImage = new Image();
      qrImage.crossOrigin = 'anonymous';
      
      qrImage.onload = () => {
        // Draw QR code centered
        const qrSize = 300;
        const qrX = (canvas.width - qrSize) / 2;
        const qrY = 20;
        ctx.drawImage(qrImage, qrX, qrY, qrSize, qrSize);
        
        // Add text overlay if metadata exists
        if (meta) {
          ctx.fillStyle = '#1f2937';
          ctx.font = 'bold 16px Arial';
          ctx.textAlign = 'center';
          
          // Only show title if it's different from domain
          const showTitle = meta.title && meta.title !== meta.domain;
          
          if (showTitle) {
            // Draw title (truncated if too long)
            const title = meta.title.length > 40 ? meta.title.substring(0, 37) + '...' : meta.title;
            ctx.fillText(title, canvas.width / 2, 360);
          }
          
          // Draw description (truncated if too long)
          if (meta.description && meta.description.length > 0) {
            ctx.font = '12px Arial';
            ctx.fillStyle = '#6b7280';
            const desc = meta.description.length > 60 ? meta.description.substring(0, 57) + '...' : meta.description;
            const yPos = showTitle ? 385 : 360;
            ctx.fillText(desc, canvas.width / 2, yPos);
          }
          
          // Draw domain (only if we have other info or it's meaningful)
          if (showTitle || meta.description) {
            ctx.font = 'bold 12px Arial';
            ctx.fillStyle = '#2563eb';
            const yPos = showTitle ? 410 : (meta.description ? 385 : 360);
            ctx.fillText(meta.domain, canvas.width / 2, yPos);
          } else {
            // If we only have domain, show it once with a message
            ctx.font = 'italic 12px Arial';
            ctx.fillStyle = '#6b7280';
            ctx.fillText('Scan to visit', canvas.width / 2, 360);
            ctx.font = 'bold 14px Arial';
            ctx.fillStyle = '#2563eb';
            ctx.fillText(meta.domain, canvas.width / 2, 385);
          }
        }
        
        // Convert canvas to data URL
        const dataUrl = canvas.toDataURL('image/png');
        setQrCode(dataUrl);
        setLoading(false);
      };
      
      qrImage.onerror = () => {
        setError('Failed to load QR code');
        setLoading(false);
      };
      
      qrImage.src = qrUrl;
      
    } catch (err) {
      setError('Failed to generate QR code');
      console.error('Error generating QR:', err);
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 sm:mt-12 md:mt-16 py-8 sm:py-12 px-4">
      <div className="max-w-lg mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              QR Code Generator
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Create beautiful QR codes with link preview
            </p>
          </div>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Text or URL
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste a link to see preview (e.g., https://example.com)"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
            />
            
            {/* WhatsApp-style link preview */}
            {isValidUrl(text) && (
              <div className="mt-3 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800 transition-all">
                {previewLoading ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 animate-pulse"></div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2 animate-pulse"></div>
                    </div>
                  </div>
                ) : previewMetadata ? (
                  <div className="flex items-start gap-3">
                    {previewMetadata.favicon && (
                      <img 
                        src={previewMetadata.favicon} 
                        alt="Favicon" 
                        className="w-10 h-10 rounded-lg bg-white dark:bg-gray-700 p-1.5 shadow-md flex-shrink-0"
                        onError={(e) => e.target.style.display = 'none'}
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-0.5 truncate">
                        {previewMetadata.title}
                      </h3>
                      <p className="text-xs text-blue-600 dark:text-blue-400 mb-1 truncate">
                        {previewMetadata.domain}
                      </p>
                      {previewMetadata.description && (
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                          {previewMetadata.description}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {new URL(text).hostname}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
            </div>
          )}
          
          <button
            onClick={generateQR}
            disabled={loading}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 font-medium transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none mb-6"
          >
            {loading ? 'Generating...' : 'Generate QR Code'}
          </button>
          
          {qrCode && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-6 shadow-inner">
                <div className="flex flex-col items-center">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
                    <img 
                      src={qrCode} 
                      alt="QR Code" 
                      className="relative rounded-xl shadow-lg border-4 border-white dark:border-gray-700"
                    />
                  </div>
                  
                  <a 
                    href={qrCode} 
                    download="qrcode.png" 
                    className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download QR Code
                  </a>
                </div>
              </div>

              {isValidUrl(text) && (
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
                  <div className="flex items-start gap-4">
                    {(metadata?.favicon) && (
                      <img 
                        src={metadata.favicon} 
                        alt="Favicon" 
                        className="w-12 h-12 rounded-lg bg-white dark:bg-gray-700 p-2 shadow-md"
                        onError={(e) => e.target.style.display = 'none'}
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {metadata?.title || new URL(text).hostname}
                      </h3>
                      <p className="text-sm text-blue-600 dark:text-blue-400 mb-2">
                        {metadata?.domain || new URL(text).hostname}
                      </p>
                      {metadata?.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                          {metadata.description}
                        </p>
                      )}
                      {!metadata && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Loading preview...
                        </p>
                      )}
                    </div>
                  </div>
                  <a 
                    href={text} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                  >
                    Visit Link
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default QRCodeGenerator;
