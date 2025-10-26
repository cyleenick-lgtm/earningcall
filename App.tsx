
import React, { useState, useCallback } from 'react';
import { summarizeTranscript } from './services/geminiService';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TranscriptInput } from './components/TranscriptInput';
import { SummaryDisplay } from './components/SummaryDisplay';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';
import { ColorPalette } from './components/ColorPalette';
import StockInfo from './components/StockInfo';

// Default colors matching the original theme
const defaultColors = {
  background: '#111827',     // from bg-gray-900
  inputArea: '#1F2937',      // from bg-gray-800
  button: '#0891b2',         // from bg-cyan-600
  summaryTitle: '#22d3ee',   // from text-cyan-400
  summaryText: '#d1d5db',    // from text-gray-300
  summaryBackground: '#1F2937', // from bg-gray-800
};


const App: React.FC = () => {
  const [transcript, setTranscript] = useState<string>('');
  const [summary, setSummary] = useState<string | null>(null);
  const [ticker, setTicker] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [colors, setColors] = useState(defaultColors);

  const handleColorChange = useCallback((key: keyof typeof defaultColors, value: string) => {
    setColors(prev => ({ ...prev, [key]: value }));
  }, []);


  const handleSummarize = useCallback(async () => {
    if (!transcript.trim()) {
      setError('Please paste a transcript first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSummary(null);
    setTicker(null); // Reset ticker on new summary generation

    try {
      const result = await summarizeTranscript(transcript);

      const lines = result.split('\n');
      let summaryLines = [...lines];
      let detectedTicker: string | null = null;
      
      // Find the ticker line, which might not be the very first line
      const tickerLineIndex = lines.findIndex(line => line.toUpperCase().startsWith('TICKER:'));
      
      if (tickerLineIndex !== -1) {
        const tickerLine = lines[tickerLineIndex];
        const tickerValue = tickerLine.substring(7).trim();
        
        if (tickerValue && tickerValue.toUpperCase() !== 'UNKNOWN') {
          detectedTicker = tickerValue;
        }
        
        // Remove the ticker line from the summary content
        summaryLines.splice(tickerLineIndex, 1);
        
        // Also remove a potential blank line immediately after the ticker line for clean spacing
        if (summaryLines.length > tickerLineIndex && summaryLines[tickerLineIndex].trim() === '') {
          summaryLines.splice(tickerLineIndex, 1);
        }
      }

      const summaryText = summaryLines.join('\n');
      setSummary(summaryText);
      setTicker(detectedTicker);

    } catch (err) {
      console.error(err);
      setError('An error occurred while generating the summary. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, [transcript]);
  
  const handleClear = () => {
    setTranscript('');
    setSummary(null);
    setError(null);
    setTicker(null); // Also clear ticker
  };
  
  // Button styles based on current state and selected colors
  const isGenerateDisabled = !transcript || isLoading;
  
  const generateButtonStyle: React.CSSProperties = {
    backgroundColor: colors.button,
    '--tw-ring-color': colors.button,
    opacity: isGenerateDisabled ? 0.6 : 1,
    transition: 'opacity 0.3s ease, transform 0.3s ease',
  };

  const clearButtonStyle: React.CSSProperties = {
    backgroundColor: colors.button,
    opacity: isLoading ? 0.4 : 0.7, // Slightly more transparent than primary, even more when disabled
    transition: 'opacity 0.3s ease',
  };

  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: colors.background, color: colors.summaryText }}>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <HeroSection />

        <ColorPalette colors={colors} onColorChange={handleColorChange} />

        <div className="max-w-4xl mx-auto rounded-xl shadow-lg p-6 md:p-8 border border-gray-700 backdrop-blur-sm" style={{ backgroundColor: `${colors.inputArea}BF`}}>
          <TranscriptInput 
            value={transcript}
            onChange={setTranscript}
            disabled={isLoading}
            backgroundColor={colors.inputArea}
            textColor={colors.summaryText}
          />

          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleSummarize}
              disabled={isGenerateDisabled}
              className="w-full flex-1 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-opacity-75"
              style={generateButtonStyle}
            >
              {isLoading ? 'Summarizing...' : 'Generate Summary'}
            </button>
             <button
              onClick={handleClear}
              disabled={isLoading}
              className="w-full sm:w-auto disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300"
              style={clearButtonStyle}
            >
              Clear
            </button>
          </div>
        </div>
        
        {isLoading && <Loader />}
        {error && <ErrorMessage message={error} />}
        
        {ticker && !isLoading && (
            <div 
             className="mt-10 max-w-4xl mx-auto"
            >
                <StockInfo ticker={ticker} />
            </div>
        )}

        {summary && (
           <div 
             className="mt-10 max-w-4xl mx-auto rounded-xl shadow-lg p-6 md:p-8 border border-gray-700"
             style={{ backgroundColor: colors.summaryBackground }}
            >
             <SummaryDisplay 
                summaryText={summary}
                titleColor={colors.summaryTitle}
                textColor={colors.summaryText}
              />
           </div>
        )}
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;