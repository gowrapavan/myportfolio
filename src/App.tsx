import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Shell from './components/Shell';
import CommandPalette from './components/CommandPalette';
import ScrollToTop from './components/ScrollToTop';
import VisitFeedback from './components/VisitFeedback';
import Home from './pages/Home';
import './components/route-loading.css';

const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Posts = lazy(() => import('./pages/Posts'));
const Post = lazy(() => import('./pages/Post'));
const NotFound = lazy(() => import('./components/NotFound'));
const ChatBot = lazy(() => import('./components/ChatBot'));
const Ziloplay = lazy(() => import('./pages/Ziloplay'));
const Goal4u = lazy(() => import('./pages/Goal4u'));
const Logs = lazy(() => import('./pages/Logs'));

// Warm the other routes once the browser is idle, so navigating feels instant.
const prefetchRoutes = () => {
  void import('./pages/Projects');
  void import('./pages/Posts');
  void import('./pages/Post');
  void import('./pages/ProjectDetail');
};

export default function App() {
  useEffect(() => {
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(prefetchRoutes); else setTimeout(prefetchRoutes, 2000);
  }, []);

  return (
    <>
      <ScrollToTop />
      <Shell>
        <Suspense fallback={<div className="route-loading" role="progressbar" aria-busy="true" aria-label="Loading page" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posts" element={<Posts />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/posts/:id" element={<Post />} />
            <Route path="/ziloplay" element={<Ziloplay />} />
            <Route path="/goal4u" element={<Goal4u />} />
            <Route path="/logs" element={<Logs />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Shell>
      <CommandPalette />
      <VisitFeedback />
      <Suspense fallback={null}><ChatBot /></Suspense>
    </>
  );
}
