import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationButtonsProps {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  backLabel?: string;
  showBack?: boolean;
  showNext?: boolean;
  disabled?: boolean;
}

const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  onBack,
  onNext,
  nextLabel = 'Next',
  backLabel = 'Back',
  showBack = true,
  showNext = true,
  disabled = false
}) => {
  return (
    <div className="flex justify-between items-center mt-8 px-2">
      {showBack ? (
        <button
          onClick={onBack}
          className="flex items-center px-5 py-3 text-gray-600 hover:text-gray-800 transition-colors rounded-lg hover:bg-gray-100"
        >
          <ChevronLeft className="w-5 h-5 mr-2" />
          {backLabel}
        </button>
      ) : (
        <div />
      )}
      
      {showNext && (
        <button
          onClick={onNext}
          disabled={disabled}
          className={`flex items-center px-8 py-3 rounded-xl transition-all duration-200 font-medium shadow-md ${
            disabled
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
              : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white hover:shadow-lg transform hover:scale-105'
          }`}
        >
          {nextLabel}
          <ChevronRight className="w-5 h-5 ml-2" />
        </button>
      )}
    </div>
  );
};

export default NavigationButtons;