import { useMemo, useState } from 'react';
import { topics } from '../data/topics';

export default function ErrorNotebookPage({ appData, setAppData }) {
  const [description, setDescription] = useState('');
  const [topicId, setTopicId] = useState(topics[0].id);
  const [filterTopic, setFilterTopic] = useState('Todos');

  const addError = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    const topic = topics.find((item) => item.id === topicId);
    const newEntry = {
      id: crypto.randomUUID(),
      topicId,
      topicTitle: topic?.title || topicId,
      description: description.trim(),
      corrected: false,
      createdAt: new Date().toISOString(),
    };
    setAppData((prev) => ({
      ...prev,
      errorNotebook: [newEntry, ...prev.errorNotebook],
    }));
    setDescription('');
  };

  const filtered = useMemo(() => {
    if (filterTopic === 'Todos') return appData.errorNotebook;
    return appData.errorNotebook.filter((item) => item.topicId === filterTopic);
  }, [appData.errorNotebook, filterTopic]);

  const toggleCorrected = (id) => {
    setAppData((prev) => ({
      ...prev,
      errorNotebook: prev.errorNotebook.map((entry) =>
        entry.id === id ? { ...entry, corrected: !entry.corrected } : entry,
      ),
    }));
  };

  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-bold">Cuaderno de errores</h2>
      <form className="card p-5 grid gap-3" onSubmit={addError}>
        <label className="text-sm">Tema asociado
          <select className="input mt-1 w-full" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
            {topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.title}</option>)}
          </select>
        </label>
        <label className="text-sm">Error
          <textarea className="input mt-1 w-full min-h-24" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Escribe el error o duda detectada..." />
        </label>
        <button className="btn-primary w-fit" type="submit">Añadir error</button>
      </form>

      <div className="card p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Listado</h3>
          <select className="input" value={filterTopic} onChange={(e) => setFilterTopic(e.target.value)}>
            <option value="Todos">Todos</option>
            {topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.title}</option>)}
          </select>
        </div>
        {filtered.length === 0 ? (
          <p className="text-sm text-slate-400">No hay errores en este filtro.</p>
        ) : (
          <ul className="space-y-2">
            {filtered.map((entry) => (
              <li key={entry.id} className="bg-slate-800/70 rounded-lg p-3">
                <p className="text-sm text-emerald-300">{entry.topicTitle}</p>
                <p>{entry.description}</p>
                <button className="btn-ghost mt-2" onClick={() => toggleCorrected(entry.id)}>
                  {entry.corrected ? 'Marcar como pendiente' : 'Marcar como corregido'}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
