import { useAuth0 } from '@auth0/auth0-react';
import { LogIn, LogOut, User } from 'lucide-react';

export default function Navbar() {
  const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0();

  return (
    // <nav className="flex justify-between items-center p-4 bg-white border-b border-gray-100 px-8">
    <nav className="sticky top-0 z-50 flex justify-between items-center p-4 bg-white border-b border-gray-100 px-8 shadow-sm">
      <span className="font-black text-xl text-purple-600">TTL.</span>
      <div className="flex items-center gap-4">
        {!isAuthenticated ? (
          <button 
            onClick={() => loginWithRedirect()}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg font-bold"
          >
            <LogIn size={18} /> Login
          </button>
        ) : (
          <div className="flex items-center gap-4">
            <img src={user.picture} alt={user.name} className="w-10 h-10 rounded-full border-2 border-purple-200" />
            <button 
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
              className="text-gray-500 hover:text-red-500 transition-colors"
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}