
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext.tsx';
import Layout from './components/Layout.tsx';
import Home from './pages/Home.tsx';
import Courses from './pages/Courses.tsx';
import CourseDetail from './pages/CourseDetail.tsx';
import Tests from './pages/Tests.tsx';
import TestEngine from './pages/TestEngine.tsx';
import TestResult from './pages/TestResult.tsx';
import CurrentAffairs from './pages/CurrentAffairs.tsx';
import Upgrade from './pages/Upgrade.tsx';
import Profile from './pages/Profile.tsx';
import Admin from './pages/Admin.tsx';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetail />} />
            <Route path="/tests" element={<Tests />} />
            <Route path="/tests/:testId/start" element={<TestEngine />} />
            <Route path="/tests/:testId/result" element={<TestResult />} />
            <Route path="/current-affairs" element={<CurrentAffairs />} />
            <Route path="/upgrade" element={<Upgrade />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
};

export default App;
