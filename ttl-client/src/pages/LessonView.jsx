import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Menu } from 'lucide-react'; // Added Loader2
import { useBreadcrumbs } from '../context/BreadcrumbContext';
import { useAuth0 } from '@auth0/auth0-react';
import CourseSidebar from '../components/CourseSidebar';
import LessonRenderer from '../components/LessonRenderer';
import DynamicLoader from '../components/DynamicLoader';
import api from '../utils/api';
import NeedsLogin from '../components/NeedsLogin';
import LessonPDFExporter from '../components/LessonPDFExporter';
import { AudioExplanation } from '../components/AudioExplanation';

export default function LessonView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);
  const { getAccessTokenSilently, isAuthenticated, isLoading } = useAuth0();
  const { setBreadcrumbs } = useBreadcrumbs();

  const contentRef = useRef(null);

  useEffect(() => {
    if (lesson) {
      setBreadcrumbs([
        { label: lesson.module.course.title, path: `/course/${lesson.module.course._id}` },
        { label: lesson.module.title, path: '#' }, // Module usually doesn't have a page
        { label: lesson.title, path: `/lesson/${lesson._id}` }
      ]);
    }
    return () => setBreadcrumbs([]);
  }, [lesson]);

  useEffect(() => {
    if (isLoading) return;

    const fetchLesson = async () => {
      setLoading(true);
      try {
        const config = {};
        // Only try to get a token if we are definitely authenticated
        if (isAuthenticated) {
          try {
            const token = await getAccessTokenSilently();
            config.headers = { Authorization: `Bearer ${token}` };
          } catch (tokenErr) {
            console.error("Token acquisition failed", tokenErr);
          }
        }

        const res = await api.get(`/lessons/${id}`, config);
        setLesson(res.data.data);
        setNeedsLogin(false);
      } catch (err) {
        console.error("Failed to fetch lesson: ", err);
        if (err.response?.status === 401 || err.response?.data?.needsAuth) {
          setNeedsLogin(true); // New state variable
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchLesson();
  }, [id, getAccessTokenSilently, isAuthenticated, isLoading]);

  if (needsLogin) return <NeedsLogin />

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <DynamicLoader topic={lesson?.title} type="lesson" />
    </div>
  );

  if (!lesson) {
    navigate('/404', { replace: true });
  }

  const courseStructure = lesson.module.course;
  return (
    <div className="flex flex-1 h-[calc(100vh-64px)] overflow-hidden">

      <CourseSidebar 
        course={courseStructure} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        activeLessonId={lesson._id}
        backLink={`/course/${courseStructure._id}`} 
        backLabel="Back to Course" 
      />

      <main className='flex-1 overflow-y-auto bg-white dark:bg-gray-900'>

        <div className="md:hidden flex items-center p-4 border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-lg"
            >
            <Menu size={20} />
          </button>
          <span className="ml-4 font-bold text-gray-900 dark:text-white truncate">
            {courseStructure.title}
          </span>
        </div>

        <div className="max-w-4xl mx-auto mt-10 px-6">
          <div 
            ref={contentRef}
            id="printable-lesson-content"
            className="bg-white dark:bg-gray-900 p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
          >
            <header className="mb-10 border-b border-gray-100 pb-8">
              <div className="mb-4 flex items-center gap-2 text-purple-600 font-bold text-sm uppercase tracking-wider">
                <BookOpen size={16} /> <span>Personalized Learning Path</span>
              </div>
              <h1 className="text-4xl font-black text-gray-900 dark:text-gray-200 mb-6 tracking-tight">{lesson.title}</h1>
              <div className='flex justify-between'>

                <div>
                  <AudioExplanation text={lesson.audioScriptHinglish} id={id}/>
                </div>

                <div className="flex justify-end">
                  <LessonPDFExporter lessonTitle={lesson.title} contentRef={contentRef} />
                </div>
              </div>
            </header>

            {/* This component handles all the complex block rendering */}
            <LessonRenderer content={lesson.content} />
            
            <div className="mt-16 pt-8 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-400 italic">
                "Logic will get you from A to B. Imagination will take you everywhere." ~ Gurt (maybe) 
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}