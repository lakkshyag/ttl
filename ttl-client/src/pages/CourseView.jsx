import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BookOpen, ChevronRight, PlayCircle, FileText, CheckCircle } from 'lucide-react';
import api from '../utils/api';

export default function CourseView() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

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

  if (loading) return ( // TODO: get loader from LessonView and make it into a resuable thing
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-pulse text-purple-600 font-medium">Loading Syllabus...</div>
    </div>
  );

  if (!course) {
    navigate('/404', { replace: true });
  }

  return (
    <div className="flex flex-1 h-[calc(100vh-64px)] overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-80 shrink-0 border-r border-gray-200 h-screen sticky top-0 overflow-y-auto bg-gray-50/50 min-h">
        <div className="p-6 border-b border-gray-200">
          <Link to="/" className="text-sm text-purple-600 font-bold hover:underline">← Back to Generator</Link>
          <h2 className="mt-4 font-bold text-gray-900 line-clamp-2">{course.title}</h2>
        </div>
        
        <nav className="p-4">
          {course.modules.map((module, mIdx) => (
            <div key={module._id} className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                Module {mIdx + 1}: {module.title}
              </h3>
              <div className="space-y-1">
                {module.lessons.map((lesson) => (
                  <Link
                    key={lesson._id}
                    to={`/lesson/${lesson._id}`}
                    className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 rounded-lg transition-colors group"
                  >
                    <PlayCircle className="w-4 h-4 text-gray-400 group-hover:text-purple-500" />
                    <span className="truncate" title={lesson.title}>{lesson.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className='flex-1 overflow-y-auto bg-white'>


        <div className="max-w-4xl mx-auto p-12 w-full">
          <div className="mb-8">
            <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full uppercase">Course Overview</span>
            <h1 className="text-4xl font-extrabold text-gray-900 mt-4 mb-6">{course.title}</h1>
            <p className="text-lg text-gray-600 leading-relaxed">{course.description}</p>
          </div>

          <div className="grid gap-6">
            <h2 className="text-2xl font-bold text-gray-900">What you'll learn</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {course.modules.map((module) => (
                <div key={module._id} className="p-5 border border-gray-100 rounded-xl bg-gray-50 flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900">{module.title}</h4>
                    <p className="text-sm text-gray-500">{module.lessons.length} Lessons</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 p-8 bg-purple-600 rounded-2xl text-white shadow-xl shadow-purple-200">
            <h3 className="text-xl font-bold mb-2">Ready to start?</h3>
            <p className="text-purple-100 mb-6">Dive into the first lesson and begin your learning journey.</p>
            <Link 
              to={`/lesson/${course.modules[0].lessons[0]._id}`}
              className="inline-flex items-center gap-2 bg-white text-purple-600 px-6 py-3 rounded-lg font-bold hover:bg-purple-50 transition-colors"
            >
              Start First Lesson <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

      </main>


    </div>
  );
}