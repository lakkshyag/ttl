import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export const MCQBlock = ({ question, options, answer }) => {
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleCheck = (index) => {
    setSelected(index);
    setIsCorrect(index === answer);
  };

  return (
    <div className="my-8 p-6 border-2 border-purple-100 rounded-2xl bg-white dark:bg-gray-900 shadow-sm">
      <h4 className="text-xl font-bold text-gray-800 mb-4">{question}</h4>
      <div className="space-y-3">
        {options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleCheck(i)}
            className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center ${
              selected === i 
                ? (isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50')
                : 'border-gray-100 hover:border-purple-300 bg-gray-50 dark:bg-gray-800'
            }`}
          >
            <span className="font-medium text-gray-600 dark:text-gray-300">{option}</span>
            {selected === i && (isCorrect ? <CheckCircle2 className="text-green-600" /> : <XCircle className="text-red-600" />)}
          </button>
        ))}
      </div>
    </div>
  );
};