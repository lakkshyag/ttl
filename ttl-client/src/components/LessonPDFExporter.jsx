import React, { useState } from 'react';
import { FileDown, Loader2 } from 'lucide-react';

export default function LessonPDFExporter({ lessonTitle, contentRef }) {
  const [isExporting, setIsExporting] = useState(false);
  
  const handleDownload = async () => {
    window.print();
  };

  return (
    <button
      onClick={handleDownload}
      disabled={isExporting}
      className="flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-xl font-bold hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-all border border-purple-200 dark:border-purple-800 disabled:opacity-50"
    >
      {isExporting ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span className='text-base'>Generating...</span>
        </>
      ) : (
        <>
          <FileDown size={16} />
          <span className='text-base'>Download PDF</span>
        </>
      )}
    </button>
  );
}