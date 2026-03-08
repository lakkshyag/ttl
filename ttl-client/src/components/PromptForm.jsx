import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Loader2 } from 'lucide-react';
import { useAuth0 } from '@auth0/auth0-react';
import api from '../utils/api';

export default function PromptForm() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { getAccessTokenSilently, isAuthenticated, loginWithRedirect } = useAuth0();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    if (!isAuthenticated) {
      loginWithRedirect();
      return;
    }

    setLoading(true);
    setError('');

    try {
      // POST to your backend generate route
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });

      const response = await api.post('/courses/generate', 
        { topic }, // Backend now gets userId from the token, so we don't need to send it in the body!
        { 
          headers: { 
            Authorization: `Bearer ${token}` 
          } 
        }
      );
      // Redirect to the Course View using the ID returned by MongoDB
      const courseId = response.data.data._id;
      navigate(`/course/${courseId}`);
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Session expired or unauthorized. Please log in again.');
      } else {
        setError('AI generation failed. Please try a different topic or try again later.');
      }
      console.error("Submission Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            className="w-full p-4 pr-12 text-lg border-2 border-purple-200 rounded-xl focus:ring-4 focus:ring-purple-100 focus:border-purple-500 outline-none transition-all shadow-sm"
            placeholder="What do you want to learn today? (e.g. String Hashing in C++)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={loading}
          />
          <Sparkles className="absolute right-4 top-4 text-purple-400" />
        </div>

        <button
          type="submit"
          disabled={loading || !topic.trim()}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" />
              AI is designing your course...
            </>
          ) : (
            'Generate Course'
          )}
        </button>
      </form>

      {error && (
        <p className="mt-4 text-red-500 text-center font-medium bg-red-50 p-3 rounded-lg border border-red-100">
          {error}
        </p>
      )}
    </div>
  );
}