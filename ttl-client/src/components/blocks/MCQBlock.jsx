// components/MCQBlock.jsx
import { useState } from 'react';
import { CheckCircle2, XCircle, Circle } from 'lucide-react';

export const MCQBlock = ({ question, options, answer }) => {
  const [selected, setSelected] = useState(null);
  const isAnswered = selected !== null;

  const getOptionStyle = (index) => {
    if (!isAnswered) return 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:border-purple-300';
    
    // If this is the correct answer
    if (index === answer) return 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400';
    
    // If the user selected this one and it's wrong
    if (selected === index && index !== answer) return 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400';
    
    // Otherwise, fade out the other options
    return 'border-gray-100 dark:border-gray-800 opacity-50 grayscale-[0.5]';
  };

  return (
    <div className="my-8 p-6 border-2 border-purple-100 dark:border-purple-900/30 rounded-2xl bg-white dark:bg-gray-900 shadow-sm transition-all no-print">
      <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-6">{question}</h4>
      <div className="space-y-3">
        {options.map((option, i) => (
          <button
            key={i}
            disabled={isAnswered}
            onClick={() => setSelected(i)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center group ${getOptionStyle(i)}`}
          >
            <span className="font-medium">{option}</span>
            <div className="shrink-0 ml-4">
              {isAnswered ? (
                i === answer ? <CheckCircle2 size={20} /> : (selected === i ? <XCircle size={20} /> : null)
              ) : (
                <Circle size={20} className="text-gray-300 dark:text-gray-600 group-hover:text-purple-400" />
              )}
            </div>
          </button>
        ))}
      </div>
      {isAnswered && (
        <p className="mt-4 text-sm font-medium text-purple-600 dark:text-purple-400 animate-in fade-in slide-in-from-top-1">
          {selected === answer ? "✨ Spot on! Brilliant." : "💡 Learning moment! The correct answer is highlighted."}
        </p>
      )}
    </div>
  );
};