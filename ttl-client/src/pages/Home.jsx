import PromptForm from '../components/PromptForm';
import Sidebar from '../components/Sidebar';

export default function Home() {
  return (
    <div className='flex flex-1 overflow-hidden'>
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-800">

        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-extrabold text-gray-900 dark:text-gray-200 tracking-tight">
              Text-to-<span className="text-purple-600">Learn</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
              Turn any topic into a structured multi-module course in seconds using Gemini 3 Flash.
            </p>
          </div>

          <PromptForm />

          <div className="mt-12 flex gap-8 text-gray-400 text-sm">
            <div className="flex items-center gap-2">✓ 3-5 Modules</div>
            <div className="flex items-center gap-2">✓ Hinglish Audio Explanations</div>
            <div className="flex items-center gap-2">✓ Video References</div>
          </div>
        </div>

      </main>

    </div>
  );
}