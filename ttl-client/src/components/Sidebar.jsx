import { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';
import { BookOpen, Trash2, Plus, X } from 'lucide-react'; 
import api from '../utils/api';
import { ConfirmationModal } from './ConfirmationModal';

export default function Sidebar({ isOpen, setIsOpen }) { 
  const [courses, setCourses] = useState([]);
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();
  const [modalConfig, setModalConfig] = useState({ isOpen: false, courseId: null, courseTitle: '' });
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchMyCourses = async () => {
    if (!isAuthenticated) return;
    try {
      const token = await getAccessTokenSilently();
      const res = await api.get('/courses/my-courses', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourses(res.data.data);
    } catch (err) {
      console.error("Error fetching sidebar courses", err);
    }
  };

  useEffect(() => { fetchMyCourses(); }, [isAuthenticated]);

  const handleDeleteClick = (e, course) => {
    e.preventDefault();
    e.stopPropagation();
    setModalConfig({ isOpen: true, courseId: course._id, courseTitle: course.title });
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      const token = await getAccessTokenSilently();
      await api.delete(`/courses/${modalConfig.courseId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourses(prev => prev.filter(c => c._id !== modalConfig.courseId));
      setModalConfig({ ...modalConfig, isOpen: false });
    } catch (err) {
      alert("Delete failed");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 
        p-4 transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:relative md:translate-x-0 md:h-screen md:top-0
      `}>
        
        {/* Mobile Close Button */}
        <button 
          onClick={() => setIsOpen(false)}
          className="md:hidden absolute right-4 top-4 p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
        >
          <X size={20} />
        </button>

        <div className="flex-1 overflow-y-auto mt-8 md:mt-0">
          <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-4 px-2">My Library</h3>
          {courses.map(course => (
            <div key={course._id} className="group flex items-center justify-between hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-xl px-2 transition-all">
              <Link to={`/course/${course._id}`} className="flex items-center gap-3 py-3 text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-300 font-medium truncate flex-1">
                <BookOpen size={18} className="text-purple-500 shrink-0" />
                <span className="truncate" title={course.title}>{course.title}</span>
              </Link>
              <button 
                onClick={(e) => handleDeleteClick(e, course)}
                className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-500 transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        <ConfirmationModal 
          isOpen={modalConfig.isOpen}
          isLoading={isDeleting}
          title="Delete Course?"
          message={`You're about to delete "${modalConfig.courseTitle || "this course"}". This is permanent!`}
          onConfirm={handleConfirmDelete}
          onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
        />

        <Link to="/" className="mt-4 flex items-center gap-2 bg-purple-600 text-white p-3 rounded-xl font-bold justify-center hover:bg-purple-700 transition-all shadow-lg">
          <Plus size={20} /> New Course
        </Link>
      </aside>
    </>
  );
}