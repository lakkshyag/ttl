import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FileDown, ArrowLeft, Languages, BookOpen } from 'lucide-react';
import LessonRenderer from '../components/LessonRenderer';
import api from '../utils/api';


export default function LessonView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const lessonRef = useRef();

  useEffect(() => {
    const fetchLesson = async () => {
      const res = await api.get(`/lessons/${id}`);
      setLesson(res.data.data);
    };
    fetchLesson();
  }, [id]);

  useEffect(() => {
    const fetchLesson = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/lessons/${id}`);
        setLesson(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLesson();
  }, [id]);

  const downloadPDF = async () => {
    window.print();
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Loader2 className="animate-spin text-purple-600 w-12 h-12 mb-4" />
      <h2 className="text-xl font-bold">AI is writing this lesson...</h2>
      <p className="text-gray-500">Wait karlo, CHT (Convex Hull Trick) seekhna hai na?</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10 flex justify-between items-center">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-purple-600 font-medium">
          <ArrowLeft size={18} /> Back to Course
        </button>
        <button 
          onClick={downloadPDF}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-all font-bold text-sm shadow-md"
        >
          <FileDown size={18} /> Download PDF
        </button>
      </nav>

      {/* Lesson Content Container */}
      <main className="max-w-3xl mx-auto mt-10 px-6">
        <div ref={lessonRef} className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
          <header className="mb-8 border-b border-gray-100 pb-6">
            <h1 className="text-3xl font-black text-gray-900 mb-2">{lesson.title}</h1>
            <div className="flex items-center gap-2 text-purple-600 font-semibold text-sm">
              <BookOpen size={16} /> Structured Learning Path
            </div>
          </header>

          <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
            {lesson.content.map((block, index) => (
              <div key={index} className={index === 1 ? "bg-purple-50 p-6 rounded-xl border-l-4 border-purple-400 italic" : ""}>
                {index === 1 && (
                  <div ref={lessonRef} className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
                    <LessonRenderer content={lesson.content} />
                  </div>
                )}
                {block}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}