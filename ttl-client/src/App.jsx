import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CourseView from './pages/CourseView';
import LessonView from './pages/LessonView';
import NotFound from './pages/NotFound';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 flex flex-col">
      <Navbar/>

      <div className="flex-1 flex">
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course/:id" element={<CourseView />} />
          <Route path="/lesson/:id" element={<LessonView />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

    </div>
  );
}

export default App;