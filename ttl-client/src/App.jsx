import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CourseView from './pages/CourseView';
import LessonView from './pages/LessonView';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course/:id" element={<CourseView />} />
          <Route path="/lesson/:id" element={<LessonView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;