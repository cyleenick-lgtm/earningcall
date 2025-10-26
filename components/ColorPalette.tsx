
import React from 'react';

interface ColorPaletteProps {
  colors: {
    background: string;
    inputArea: string;
    button: string;
    summaryTitle: string;
    summaryText: string;
    summaryBackground: string;
  };
  onColorChange: (key: keyof ColorPaletteProps['colors'], value: string) => void;
}

const ColorInput: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ label, value, onChange }) => (
    <div className="flex flex-col items-center text-center">
        <label className="text-sm text-gray-400 mb-2">{label}</label>
        <div className="relative w-10 h-10 rounded-full border-2 border-gray-600 overflow-hidden cursor-pointer">
            <input
                type="color"
                value={value}
                onChange={onChange}
                className="absolute top-0 left-0 w-full h-full cursor-pointer opacity-0"
                title={`Select color for ${label}`}
            />
            <div className="w-full h-full" style={{ backgroundColor: value }} />
        </div>
    </div>
);


export const ColorPalette: React.FC<ColorPaletteProps> = ({ colors, onColorChange }) => {
  return (
    <div className="max-w-4xl mx-auto mb-8 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
      <h3 className="text-lg font-semibold text-center text-gray-300 mb-4">🎨 Customize Theme</h3>
      <div className="flex justify-center items-center gap-4 md:gap-8 flex-wrap">
        <ColorInput
          label="Background"
          value={colors.background}
          onChange={(e) => onColorChange('background', e.target.value)}
        />
        <ColorInput
          label="Input Area"
          value={colors.inputArea}
          onChange={(e) => onColorChange('inputArea', e.target.value)}
        />
        <ColorInput
          label="Button"
          value={colors.button}
          onChange={(e) => onColorChange('button', e.target.value)}
        />
        <ColorInput
          label="Title Text"
          value={colors.summaryTitle}
          onChange={(e) => onColorChange('summaryTitle', e.target.value)}
        />
         <ColorInput
          label="Body Text"
          value={colors.summaryText}
          onChange={(e) => onColorChange('summaryText', e.target.value)}
        />
         <ColorInput
          label="Summary BG"
          value={colors.summaryBackground}
          onChange={(e) => onColorChange('summaryBackground', e.target.value)}
        />
      </div>
    </div>
  );
};
