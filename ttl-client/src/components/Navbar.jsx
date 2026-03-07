import { useAuth0 } from '@auth0/auth0-react';
import { LogIn, LogOut, User, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { loginWithRedirect, logout, isAuthenticated, user, isLoading } = useAuth0();
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
           (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  if (isLoading) return <nav className="h-16 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800"></nav>;


  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-8 shadow-sm">
      <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">T</div>
        <span className="font-black text-xl text-purple-600 tracking-tighter cursor-pointer">
          TTL.
        </span>
      </Link>

      <div className="flex items-center gap-4">

        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-xl bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all border border-gray-200 dark:border-gray-700"
          aria-label="Toggle Dark Mode"
        >
          {isDark ? <Moon size={20} className="text-purple-300" /> : <Sun size={20} className="text-purple-700" />}
        </button>

        {!isAuthenticated ? (
          <button 
            onClick={() => loginWithRedirect()}
            className="flex items-center gap-2 bg-purple-600 hover:opacity-80 text-white px-4 py-2 rounded-lg font-bold"
          >
            <LogIn size={18} /> Login
          </button>
        ) : (
          <div className="flex items-center gap-4">
            <img src={user.picture} alt={user.name} className="w-10 h-10 rounded-full border-2 text-purple-600 dark:text-purple-300" />
            <button 
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
              className="text-purple-600 dark:text-purple-300 hover:text-red-500 transition-colors"
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}