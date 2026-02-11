import StatCard from '../components/StatCard';
import { topics } from '../data/topics';

const checklistItems = [
  { key: 'temaNuevo', label: 'Tema nuevo' },
  { key: 'test', label: 'Test' },
  { key: 'repaso', label: 'Repaso' },
  { key: 'informatica', label: 'Informática' },
];

export default function DashboardPage({ appData, setAppData }) {
  const totalDays = 84;
  const elapsedDays = Math.min(
    totalDays,
    Math.max(0, Math.floor((Date.now() - new Date(appData.startDate).getTime()) / (1000 * 60 * 60 * 24))),
  );

  const completedTopics = Object.values(appData.topicStatus).filter((status) => status === 'Completado').length;
  const progress = Math.round((completedTopics / topics.length) * 100);

  const onChecklistToggle = (key) => {
    setAppData((prev) => ({
      ...prev,
      checklist: {
        ...prev.checklist,
        [key]: !prev.checklist[key],
      },
    }));
  };

  const completeDay = () => {
    const allChecked = Object.values(appData.checklist).every(Boolean);
    if (!allChecked) return;
    setAppData((prev) => ({
      ...prev,
      completedDays: Math.min(totalDays, prev.completedDays + 1),
      checklist: {
        temaNuevo: false,
        test: false,
        repaso: false,
        informatica: false,
      },
    }));
  };

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-white">Dashboard de preparación</h2>
        <p className="text-slate-400 mt-1">Control diario para una preparación intensiva y sostenible.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Plan 12 semanas" value={`${appData.completedDays}/${totalDays} días completados`} hint={`Días transcurridos: ${elapsedDays}`} />
        <StatCard label="Progreso general" value={`${progress}%`} hint={`${completedTopics}/${topics.length} temas completados`} />
        <StatCard label="Preguntas realizadas" value={appData.stats.questionsDone} />
        <StatCard label="Simulacros completados" value={appData.stats.mocksCompleted} />
        <StatCard label="Sesiones Pomodoro" value={appData.stats.pomodoroSessions} />
      </div>

      <div className="card p-5">
        <h3 className="text-lg font-semibold text-white mb-4">Checklist diario</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {checklistItems.map((item) => (
            <label key={item.key} className="flex items-center gap-2 p-3 rounded-lg bg-slate-800/70 cursor-pointer">
              <input type="checkbox" checked={appData.checklist[item.key]} onChange={() => onChecklistToggle(item.key)} className="h-4 w-4" />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
        <button
          onClick={completeDay}
          disabled={!Object.values(appData.checklist).every(Boolean)}
          className="btn-primary mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Marcar día completado
        </button>
      </div>
    </section>
  );
}
