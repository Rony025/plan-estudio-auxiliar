import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { topicMap } from '../data/topics';

export default function TopicPage({ appData, setAppData }) {
  const { topicId } = useParams();
  const topic = topicMap[topicId];

  const status = appData.topicStatus[topicId] || 'Pendiente';
  const note = appData.topicNotes[topicId] || '';

  const saveNote = (value) => {
    setAppData((prev) => ({
      ...prev,
      topicNotes: {
        ...prev.topicNotes,
        [topicId]: value,
      },
    }));
  };

  const markCompleted = () => {
    setAppData((prev) => ({
      ...prev,
      topicStatus: {
        ...prev.topicStatus,
        [topicId]: 'Completado',
      },
    }));
  };

  const addToErrors = () => {
    if (!topic) return;
    const newError = {
      id: crypto.randomUUID(),
      topicId,
      topicTitle: topic.title,
      description: `Duda detectada en ${topic.title}`,
      corrected: false,
      createdAt: new Date().toISOString(),
    };
    setAppData((prev) => ({
      ...prev,
      errorNotebook: [newError, ...prev.errorNotebook],
    }));
  };

  const badgeClass = useMemo(() => {
    if (status === 'Completado') return 'bg-emerald-700';
    if (status === 'En curso') return 'bg-blue-700';
    return 'bg-slate-700';
  }, [status]);

  if (!topic) {
    return <p>Tema no encontrado.</p>;
  }

  return (
    <section className="space-y-5">
      <header className="card p-5">
        <h2 className="text-2xl font-bold text-white">{topic.title}</h2>
        <span className={`inline-block mt-2 px-2 py-1 rounded text-xs ${badgeClass}`}>{status}</span>
      </header>

      <div className="card p-5">
        <h3 className="text-lg font-semibold mb-3">Teoría (editable)</h3>
        <textarea
          className="input min-h-48 w-full"
          value={note}
          placeholder="Escribe aquí tus apuntes, artículos clave y repasos activos..."
          onChange={(e) => saveNote(e.target.value)}
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="btn-primary" onClick={markCompleted}>Marcar como completado</button>
          <button className="btn-ghost" onClick={addToErrors}>Añadir al cuaderno de errores</button>
        </div>
      </div>
    </section>
  );
}
