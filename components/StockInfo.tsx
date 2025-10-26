import React, { useEffect, useRef, memo } from 'react';

interface StockInfoProps {
  ticker: string;
}

// Using memo to prevent re-rendering if props haven't changed.
const StockInfo: React.FC<StockInfoProps> = memo(({ ticker }) => {
  const container = useRef<HTMLDivElement>(null);

  // useEffect handles the creation of the TradingView script.
  // It runs only when the ticker changes, preventing script re-injection on other state updates.
  useEffect(() => {
    const containerRef = container.current;
    if (containerRef) {
      // Clear previous widget before adding a new one
      containerRef.innerHTML = '';
      
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "symbols": [
            [
              ticker,
              `${ticker}|1D`
            ]
        ],
        "chartOnly": false,
        "width": "100%",
        "height": "100%",
        "locale": "en",
        "colorTheme": "dark",
        "autosize": true,
        "showVolume": false,
        "showMA": false,
        "hideDateRanges": false,
        "hideMarketStatus": false,
        "hideSymbolLogo": false,
        "scalePosition": "right",
        "scaleMode": "Normal",
        "fontFamily": "-apple-system, BlinkMacSystemFont, Trebuchet MS, Roboto, Ubuntu, sans-serif",
        "fontSize": "12",
        "noTimeScale": false,
        "valuesTracking": "1",
        "changeMode": "price-and-percent",
        "chartType": "area",
        "backgroundColor": "rgba(0, 0, 0, 0)",
      });
      containerRef.appendChild(script);
    }
  }, [ticker]);

  return (
    <div className="tradingview-widget-container" ref={container} style={{ height: '100px' }}>
      <div className="tradingview-widget-container__widget" style={{height: '100%', width: '100%'}}></div>
    </div>
  );
});

export default StockInfo;