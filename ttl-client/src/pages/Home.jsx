import PromptForm from '../components/PromptForm';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
          Text-to-<span className="text-purple-600">Learn</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-lg mx-auto">
          Turn any topic into a structured multi-module course in seconds using Gemini 3 Flash.
        </p>
      </div>

      <PromptForm />

      <div className="mt-12 flex gap-8 text-gray-400 text-sm">
        <div className="flex items-center gap-2">✓ 3-5 Modules</div>
        <div className="flex items-center gap-2">✓ Hinglish Explanations</div>
        <div className="flex items-center gap-2">✓ Video References</div>
      </div>
    </div>
  );
}