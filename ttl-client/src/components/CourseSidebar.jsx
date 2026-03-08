// components/CourseSidebar.jsx
import { Link } from 'react-router-dom';
import { PlayCircle, ChevronLeft } from 'lucide-react';
import { X } from 'lucide-react';

export default function CourseSidebar({ course, isOpen, setIsOpen, activeLessonId, backLink, backLabel }) {
  if (!course) return null;

  return (
    <>
      {/* 1. MOBILE BACKDROP: Dims the background when sidebar is open */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* <aside className="w-80 shrink-0 border-r border-gray-200 dark:bg-gray-800/800 h-full overflow-y-auto bg-gray-50/50 no-print"> */}
      <aside className={`
        overflow-y-auto fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:relative md:translate-x-0 
      `}>

        <button 
          onClick={() => setIsOpen(false)}
          className="md:hidden absolute right-4 top-4 p-2 text-gray-500"
        >
          <X size={24} />
        </button>

        {/* Back Button Section */}
        <div className="p-6 border-b border-gray-200 dark:bg-gray-800/800 sticky top-0 bg-gray-50/50 backdrop-blur-sm z-10">
          <Link to={backLink} className="text-sm text-purple-600 font-bold hover:underline flex items-center gap-1">
            <ChevronLeft size={16} /> {backLabel}
          </Link>
          <h2 className="mt-4 font-bold text-gray-900 dark:text-gray-200 line-clamp-2">{course.title}</h2>
        </div>
        
        {/* Navigation */}
        <nav className="p-4">
          {course.modules?.map((module, mIdx) => (
            <div key={module._id} className="mb-6">
              <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-3 px-2">
                {module.title}
              </h3>
              <div className="space-y-1">
                {module.lessons?.map((lesson) => (
                  <Link
                    key={lesson._id}
                    to={`/lesson/${lesson._id}`}
                    className={`flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors group ${
                      activeLessonId === lesson._id 
                      ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 font-semibold' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 dark:hover:text-purple-300'
                    }`}
                  >
                    <PlayCircle className={`w-4 h-4 ${activeLessonId === lesson._id ? 'text-purple-600' : 'text-gray-400 group-hover:text-purple-500'}`} />
                    <span className="truncate" title={lesson.title}>{lesson.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}