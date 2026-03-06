// components/Sidebar.jsx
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
    <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 p-4 hidden md:flex flex-col">
      <Link to="/" className="flex items-center gap-2 mb-8 px-2">
        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">T</div>
        <span className="font-black text-xl text-purple-600">TTL.</span>
      </Link>

      <div className="flex-1 overflow-y-auto">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">My Library</h3>
        {courses.map(course => (
          <div key={course._id} className="group flex items-center justify-between hover:bg-purple-50 rounded-xl px-2 transition-all">
            <Link to={`/course/${course._id}`} className="flex items-center gap-3 py-3 text-gray-700 font-medium truncate flex-1">
              <BookOpen size={18} className="text-purple-500 shrink-0" />
              <span className="truncate">{course.title}</span>
            </Link>
            <button 
              onClick={(e) => handleDelete(e, course._id)}
              className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 transition-all"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <Link to="/" className="mt-4 flex items-center gap-2 bg-purple-600 text-white p-3 rounded-xl font-bold justify-center hover:bg-purple-700 transition-all shadow-lg shadow-purple-100">
        <Plus size={20} /> New Course
      </Link>
    </aside>
  );
}