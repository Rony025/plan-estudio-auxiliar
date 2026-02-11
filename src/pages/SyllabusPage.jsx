import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { topics } from '../data/topics';

const statusStyles = {
  Pendiente: 'bg-slate-700 text-slate-100',
  'En curso': 'bg-blue-700 text-white',
  Completado: 'bg-emerald-700 text-white',
};

export default function SyllabusPage({ appData, setAppData }) {
  const navigate = useNavigate();

  const groupedTopics = useMemo(
    () => topics.reduce((acc, topic) => {
      if (!acc[topic.block]) acc[topic.block] = [];
      acc[topic.block].push(topic);
      return acc;
    }, {}),
    [],
  );

  const studyTopic = (topicId) => {
    setAppData((prev) => ({
      ...prev,
      topicStatus: {
        ...prev.topicStatus,
        [topicId]: prev.topicStatus[topicId] === 'Completado' ? 'Completado' : 'En curso',
      },
    }));
    navigate(`/temas/${topicId}`);
  };

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-white">Temario</h2>
      </header>
      {Object.entries(groupedTopics).map(([blockName, blockTopics]) => (
        <div key={blockName} className="card p-5 space-y-4">
          <h3 className="text-lg font-semibold text-emerald-400">{blockName}</h3>
          <div className="space-y-3">
            {blockTopics.map((topic) => {
              const status = appData.topicStatus[topic.id] || 'Pendiente';
              return (
                <div key={topic.id} className="bg-slate-800/70 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div>
                    <p className="font-medium text-white">{topic.title}</p>
                    <span className={`inline-block mt-2 text-xs px-2 py-1 rounded ${statusStyles[status]}`}>{status}</span>
                  </div>
                  <button className="btn-secondary" onClick={() => studyTopic(topic.id)}>
                    Estudiar
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
