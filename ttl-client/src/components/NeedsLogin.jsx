import { useAuth0 } from '@auth0/auth0-react';
import { Lock, LogIn } from 'lucide-react';

export default function NeedsLogin({ message }) {
  const { loginWithRedirect } = useAuth0();
  const handleLogin = () => {
    loginWithRedirect({
      appState: {
        // This saves the current URL path so we can go back to it
        returnTo: window.location.pathname,
      },
    });
  };

  return (
    <div className="w-full h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-800 flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white dark:bg-gray-900 p-10 rounded-3xl shadow-xl shadow-purple-100 dark:shadow-purple-900 text-center max-w-sm border border-purple-50">
        <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="text-purple-600" size={30} />
        </div>
        
        <h2 className="text-2xl font-extrabold text-gray-900 dark:text-gray-200 mb-4">Generation Required</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
          {message || "This lesson hasn't been written yet. Log in to have the AI generate it for this learning path."}
        </p>

        <button 
          onClick={handleLogin}
          className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-purple-700 transition-all shadow-lg shadow-purple-100 dark:shadow-purple-900"
        >
          <LogIn size={20} /> Login to Generate
        </button>
      </div>
    </div>
  );
}