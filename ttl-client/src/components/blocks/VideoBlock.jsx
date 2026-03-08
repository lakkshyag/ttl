import { useState, useEffect } from 'react';
import axios from 'axios';
import { Youtube, Loader2 } from 'lucide-react';
import { useAuth0 } from '@auth0/auth0-react';
import api from '../../utils/api';

export const VideoBlock = ({ query }) => {
  const [videoId, setVideoId] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getAccessTokenSilently } = useAuth0();

  console.log("videoid: ", videoId);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const token = await getAccessTokenSilently();
        console.log("getting vide: ", token);
    
        const { data } = await api.get(`/youtube/search?query=${encodeURIComponent(query)}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        console.log("data: ", data);

        setVideoId(data.videoId);
      } catch (err) {
        console.error("Video fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [query]);

  if (loading) return (
    <div className="aspect-video w-full bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center animate-pulse">
      <Loader2 className="animate-spin text-purple-600" />
    </div>
  );

  if (!videoId) return null;

  return (
    <div className="my-10 space-y-4">
      <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold mb-4">
        <Youtube /> <span>Recommended Video</span>
      </div>
      <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          className="absolute inset-0 w-full h-full"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <p className="text-xs text-gray-400 italic text-center">
        Video automatically selected based on: "{query}"
      </p>
    </div>
  );
};