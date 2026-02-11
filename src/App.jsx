import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { useLocalStorage } from './hooks/useLocalStorage';
import { defaults } from './data/storageDefaults';
import DashboardPage from './pages/DashboardPage';
import SyllabusPage from './pages/SyllabusPage';
import TopicPage from './pages/TopicPage';
import PomodoroPage from './pages/PomodoroPage';
import MockExamPage from './pages/MockExamPage';
import FlashcardsPage from './pages/FlashcardsPage';
import ErrorNotebookPage from './pages/ErrorNotebookPage';
import { canAccessApp } from './auth';

export default function App() {
  const [appData, setAppData] = useLocalStorage('auxiliar-age-data', defaults.appData);

  const updateAppData = (updater) => {
    setAppData((prev) => (typeof updater === 'function' ? updater(prev) : updater));
  };

  if (!canAccessApp()) {
    return <div className="min-h-screen grid place-items-center text-slate-200">Acceso restringido</div>;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage appData={appData} setAppData={updateAppData} />} />
        <Route path="/temario" element={<SyllabusPage appData={appData} setAppData={updateAppData} />} />
        <Route path="/temas/:topicId" element={<TopicPage appData={appData} setAppData={updateAppData} />} />
        <Route path="/pomodoro" element={<PomodoroPage appData={appData} setAppData={updateAppData} />} />
        <Route path="/simulacro" element={<MockExamPage appData={appData} setAppData={updateAppData} />} />
        <Route path="/flashcards" element={<FlashcardsPage appData={appData} setAppData={updateAppData} />} />
        <Route path="/errores" element={<ErrorNotebookPage appData={appData} setAppData={updateAppData} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
