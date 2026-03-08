import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, CheckCircle, Menu } from 'lucide-react';
import { useBreadcrumbs } from '../context/BreadcrumbContext';
import CourseSidebar from '../components/CourseSidebar';
import DynamicLoader from '../components/DynamicLoader';
import api from '../utils/api';

export default function CourseView() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { setBreadcrumbs } = useBreadcrumbs();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data.data);
      } catch (err) {
        console.error("Failed to fetch course", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  useEffect(() => {
    if (course) {
      setBreadcrumbs([
        { label: course.title, path: `/course/${course._id}` }
      ]);
    }
    // Clear breadcrumbs on unmount
    return () => setBreadcrumbs([]);
  }, [course]);

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <DynamicLoader topic={course?.title} type="syllabus" />
    </div>
  );

  if (!course) {
    navigate('/404', { replace: true });
  }

  return (
    <div className="flex flex-1 h-[calc(100vh-64px)] overflow-hidden">
      {/* Sidebar Navigation */}
      <CourseSidebar 
        course={course} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        backLink="/" 
        backLabel="Back to Generator" 
      />

      {/* Main Content Area */}
      <main className='flex-1 overflow-y-auto bg-white dark:bg-gray-900'>

        <div className="md:hidden flex items-center p-4 border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-lg"
            >
            <Menu size={20} />
          </button>
          <span className="ml-4 font-bold text-gray-900 dark:text-white truncate">
            {course.title}
          </span>
        </div>

        <div className="max-w-4xl mx-auto p-12 w-full">
          <div className="mb-8">
            <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-bold rounded-full uppercase">Course Overview</span>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-gray-200 mt-4 mb-6">{course.title}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{course.description}</p>
          </div>

          <div className="grid gap-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-200">What you'll learn</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {course.modules.map((module) => (
                <div key={module._id} className="p-5 border border-gray-100 rounded-xl bg-gray-50 dark:bg-gray-800 flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-gray-200">{module.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{module.lessons.length} Lessons</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 p-8 bg-purple-600 rounded-2xl text-white shadow-xl shadow-purple-100 dark:shadow-purple-900">
            <h3 className="text-xl font-bold mb-2">Ready to start?</h3>
            <p className="text-purple-100 mb-6">Dive into the first lesson and begin your learning journey.</p>
            <Link 
              to={`/lesson/${course.modules[0].lessons[0]._id}`}
              className="inline-flex items-center gap-2 bg-white text-purple-600 px-6 py-3 rounded-lg font-bold hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-colors"
            >
              Start First Lesson <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

      </main>


    </div>
  );
}