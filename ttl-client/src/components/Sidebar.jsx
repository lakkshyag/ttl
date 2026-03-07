import { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';
import { BookOpen, Trash2, Plus } from 'lucide-react';
import api from '../utils/api';

export default function Sidebar() {
  const [courses, setCourses] = useState([]);
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();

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

  const handleDelete = async (e, id) => {
    e.preventDefault(); // Stop navigation to course
    if (!window.confirm("Delete this course forever?")) return;
    
    try {
      const token = await getAccessTokenSilently();
      await api.delete(`/courses/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourses(courses.filter(c => c._id !== id));
    } catch (err) {
      alert("Failed to delete");
    }
  };

  return (
    <aside className="w-64 shrink-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen sticky top-0 p-4 hidden md:flex flex-col">

      <div className="flex-1 overflow-y-auto">

        <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-4 px-2">My Library</h3>
        {courses.map(course => (
          <div key={course._id} className="group flex items-center justify-between hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-xl px-2 transition-all">
            <Link to={`/course/${course._id}`} className="flex items-center gap-3 py-3 text-gray-700 dark:text-gray-300  hover:text-purple-700 dark:hover:text-purple-300 font-medium truncate flex-1">
              <BookOpen size={18} className="text-purple-500 shrink-0" />
              <span className="truncate" title={course.title}>{course.title}</span>
            </Link>
            <button 
              onClick={(e) => handleDelete(e, course._id)}
              className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-500 transition-all"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <Link to="/" className="mt-4 flex items-center gap-2 bg-purple-600 text-white p-3 rounded-xl font-bold justify-center hover:bg-purple-700 transition-all shadow-lg">
        <Plus size={20} /> New Course
      </Link>
    </aside>
  );
}