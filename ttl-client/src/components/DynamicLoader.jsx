import React, { useMemo } from 'react';
import { Loader2 } from 'lucide-react';

const GENERIC_MESSAGES = [
  "Teaching the AI everything I know... which is a lot.",
  "Cooking up the perfect explanation. Don't let it burn.",
  "Chai break? The AI is currently typing like a maniac.",
  "Consulting the knowledge spirits for this one...",
  "Pixelating the wisdom... please hold.",
  "The AI is thinking... yes, it hurts it too."
];

const TOPIC_EASTER_EGGS = {
  "Convex Hull Trick": "Wait karlo, CHT seekhna hai na? Finding the upper hull...",
  "KMP": "Searching for the prefix that is also a suffix...",
  "React": "Centering the divs of knowledge...",
  "Database": "Querying the universe. Indexing the stars...",
  "Python": "Indenting the logic. Watching out for snakes..."
};

export default function DynamicLoader({ topic, type = "lesson" }) {
  const funnyMessage = useMemo(() => {
    // 1. Check if the topic exactly matches or contains an easter egg keyword
    const eggKey = Object.keys(TOPIC_EASTER_EGGS).find(key => 
      topic?.toLowerCase().includes(key.toLowerCase())
    );

    if (eggKey) return TOPIC_EASTER_EGGS[eggKey];

    // 2. Otherwise, pick a random generic message
    return GENERIC_MESSAGES[Math.floor(Math.random() * GENERIC_MESSAGES.length)];
  }, [topic]);

  const title = type === "syllabus" ? "Building your path..." : "AI is writing this lesson...";

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full animate-in fade-in duration-700">
      <div className="relative mb-6">
        <Loader2 className="animate-spin text-purple-600 w-16 h-16" strokeWidth={1.5} />
        <div className="absolute inset-0 bg-purple-200 blur-2xl opacity-20 animate-pulse"></div>
      </div>
      
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-200 tracking-tight">{title}</h2>
      <p className="text-gray-600 dark:text-gray-300 mt-3 italic text-center max-w-xs px-4">
        {funnyMessage}
      </p>

      {/* Subtle progress indicator */}
      <div className="mt-8 w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-purple-600 animate-loading-bar"></div>
      </div>
    </div>
  );
}