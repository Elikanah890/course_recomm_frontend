import React from 'react';

interface ButtonOption {
  value: string;
  label: string;
  labelSw?: string;
}

interface ButtonGroupProps {
  options: ButtonOption[];
  onSelect: (value: string) => void;
  language: string;
  className?: string;
}

const ButtonGroup: React.FC<ButtonGroupProps> = ({ 
  options, 
  onSelect, 
  language,
  className = ''
}) => {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onSelect(option.value)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg transform hover:scale-105"
        >
          {language === 'swahili' && option.labelSw ? option.labelSw : option.label}
        </button>
      ))}
    </div>
  );
};

export default ButtonGroup;