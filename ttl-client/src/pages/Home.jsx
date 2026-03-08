import { useState } from 'react';
import { Menu } from 'lucide-react'; // Added Menu icon
import PromptForm from '../components/PromptForm';
import Sidebar from '../components/Sidebar';

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className='flex flex-1 h-screen overflow-hidden'>
      {/* Pass state to Sidebar */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-800 relative">
        
        {/* Mobile Header Toggle */}
        <div className="md:hidden flex items-center p-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 sticky top-0 z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-purple-600 bg-purple-50 dark:bg-purple-900/20 rounded-lg"
          >
            <Menu size={24} />
          </button>
          <h2 className="ml-4 font-bold text-gray-900 dark:text-white">Text-to-Learn</h2>
        </div>

        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-extrabold text-gray-900 dark:text-gray-200 tracking-tight">
              Text-to-<span className="text-purple-600">Learn</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
              Turn any topic into a structured multi-module course.
            </p>
          </div>

          <PromptForm />

          {/* Features - Stack them on mobile */}
          <div className="mt-12 flex flex-col md:flex-row gap-4 md:gap-8 text-gray-400 text-sm">
            <div className="flex items-center gap-2">✓ 3-5 Modules</div>
            <div className="flex items-center gap-2">✓ Hinglish Audio Explanations</div>
            <div className="flex items-center gap-2">✓ Video References</div>
          </div>
        </div>
      </main>
    </div>
  );
}