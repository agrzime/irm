
import React from 'react';

interface ErrorDisplayProps {
  message: string;
  onBack: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message, onBack }) => {
  return (
    <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg relative text-center" role="alert">
      <strong className="font-bold">Erreur!</strong>
      <span className="block sm:inline ml-2">{message}</span>
      <div className="mt-4">
        <button
            onClick={onBack}
            className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 flex items-center mx-auto"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Retour
        </button>
      </div>
    </div>
  );
};

export default ErrorDisplay;
