import { useState } from 'react';
import api from '../utils/api';
import { PlayCircle, Loader2, AlertCircle } from 'lucide-react';
import { useAuth0 } from '@auth0/auth0-react'; 

export const AudioExplanation = ({ text, id }) => {
  const [audioUrl, setAudioUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const { getAccessTokenSilently } = useAuth0();

  // Retroactive Check: If no script exists in the DB
  if (!text) {
    return (
      <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl flex items-center gap-3 border border-dashed border-gray-200 dark:border-gray-700">
        <AlertCircle size={18} className="text-gray-400" />
        <p className="text-sm text-gray-500 italic">Hinglish audio not available for this lesson.</p>
      </div>
    );
  }

  const handlePlay = async () => {
    if (audioUrl) return; 
    setLoading(true);

    try {
      const token = await getAccessTokenSilently();

      const response = await api.post('/tts/generate', 
        { text, lessonId: id }, 
        { 
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const url = response.data.url;
      setAudioUrl(url);
    } catch (err) {
      console.error("Audio generation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-purple-50 dark:bg-purple-900/10 rounded-2xl flex items-center gap-4 border border-purple-100 dark:border-purple-800/30 shadow-sm">
      <button 
        onClick={handlePlay} 
        disabled={loading}
        className="text-purple-600 hover:text-purple-700 transition-colors disabled:opacity-50"
      >
        {loading ? <Loader2 className="animate-spin" size={32} /> : <PlayCircle size={32} />}
      </button>
      <div className="flex-1">
        <p className="font-bold text-sm text-purple-900 dark:text-purple-200">
          Audio Explainer <span className="text-xs font-normal opacity-70">(Summarize in Hinglish)</span>
        </p>
        {audioUrl ? (
          <audio src={audioUrl} controls className="h-8 mt-2 w-full max-w-xs" autoPlay />
        ) : (
          <p className="text-xs text-purple-600 dark:text-purple-300">Click play to generate AI voice summary</p>
        )}
      </div>
    </div>
  );
};