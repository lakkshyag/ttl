import { useNavigate, Link } from 'react-router-dom';
import { Home, ArrowLeft, Ghost } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-800 flex flex-col items-center justify-center p-6 text-center">
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800 flex flex-col items-center justify-center p-6 text-center">
        {/* Visual Element */}
        <div className="bg-white dark:bg-gray-900 p-8 rounded-full shadow-xl shadow-purple-100 dark:shadow-purple-900 mb-8 animate-bounce">
          <Ghost size={80} className="text-purple-600" />
        </div>

        {/* Text Content */}
        <h1 className="text-6xl font-black text-gray-900 dark:text-gray-200 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-200 mb-2">Wait, where are we?</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-md mb-10 leading-relaxed">
          This page doesn't exist. It might have been deleted, or perhaps the AI 
          hasn't hallucinated it into existence yet.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 rounded-xl font-bold hover:bg-gray-300 transition-all"
          >
            <ArrowLeft size={18} /> Go Back
          </button>
          
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 shadow-lg shadow-purple-100 dark:shadow-purple-900 transition-all"
          >
            <Home size={18} /> Back to Home
          </Link>
        </div>

        <div className="mt-12 text-xs text-gray-400 uppercase tracking-widest font-semibold">
          Text To Learn (TTL) • 2026
        </div>
      </div>
    </div>
  );
}