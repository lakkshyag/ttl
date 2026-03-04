import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FileDown, ArrowLeft, BookOpen, Loader2 } from 'lucide-react'; // Added Loader2
import LessonRenderer from '../components/LessonRenderer';
import api from '../utils/api';

export default function LessonView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLesson = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/lessons/${id}`);
        setLesson(res.data.data);
      } catch (err) {
        console.error("Failed to fetch lesson", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLesson();
  }, [id]);

  const downloadPDF = () => window.print();

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Loader2 className="animate-spin text-purple-600 w-12 h-12 mb-4" />
      <h2 className="text-xl font-bold text-gray-800">AI is writing this lesson...</h2>
      <p className="text-gray-500 mt-2 italic">Wait karlo, CHT (Convex Hull Trick) seekhna hai na?</p>
    </div>
  );

  if (!lesson) return <div className="p-10 text-center">Lesson not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10 flex justify-between items-center no-print">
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

      <main className="max-w-3xl mx-auto mt-10 px-6">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
          <header className="mb-10 border-b border-gray-100 pb-8">
            <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">{lesson.title}</h1>
            <div className="flex items-center gap-2 text-purple-600 font-bold text-sm uppercase tracking-wider">
              <BookOpen size={16} /> <span>Personalized Learning Path</span>
            </div>
          </header>

          {/* This component handles all the complex block rendering */}
          <LessonRenderer content={lesson.content} />
          
          <div className="mt-16 pt-8 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-400 italic">
              "Logic will get you from A to B. Imagination will take you everywhere." — AI Teacher
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}