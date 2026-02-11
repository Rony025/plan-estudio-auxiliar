import { useMemo, useState } from 'react';
import { flashcardsData } from '../data/flashcards';

const ratings = [
  { key: 'sabia', label: 'Lo sabía' },
  { key: 'dude', label: 'Dudé' },
  { key: 'noSabia', label: 'No lo sabía' },
];

export default function FlashcardsPage({ appData, setAppData }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [category, setCategory] = useState('Todas');

  const source = useMemo(() => {
    const byCategory = category === 'Todas' ? flashcardsData : flashcardsData.filter((card) => card.category === category);
    if (!appData.flashcards.difficultOnly) return byCategory;
    return byCategory.filter((card) => {
      const ans = appData.flashcards.answers[card.id];
      return ans === 'dude' || ans === 'noSabia';
    });
  }, [category, appData.flashcards]);

  const card = source[index] || null;

  const saveAnswer = (value) => {
    if (!card) return;
    setAppData((prev) => ({
      ...prev,
      flashcards: {
        ...prev.flashcards,
        answers: {
          ...prev.flashcards.answers,
          [card.id]: value,
        },
      },
    }));
    setFlipped(false);
    setIndex((prev) => (prev + 1) % Math.max(source.length, 1));
  };

  const stats = useMemo(() => {
    const all = Object.values(appData.flashcards.answers);
    return {
      sabia: all.filter((x) => x === 'sabia').length,
      dude: all.filter((x) => x === 'dude').length,
      noSabia: all.filter((x) => x === 'noSabia').length,
    };
  }, [appData.flashcards.answers]);

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap gap-3 items-center justify-between">
        <h2 className="text-2xl font-bold">Flashcards</h2>
        <div className="flex gap-2">
          <select className="input" value={category} onChange={(e) => { setCategory(e.target.value); setIndex(0); }}>
            <option>Todas</option>
            <option>Constitución</option>
            <option>Ley 39/2015</option>
            <option>Ley 40/2015</option>
            <option>Informática</option>
            <option>Resto</option>
          </select>
          <button
            className={`btn ${appData.flashcards.difficultOnly ? 'bg-amber-600' : 'bg-slate-800'}`}
            onClick={() =>
              setAppData((prev) => ({
                ...prev,
                flashcards: { ...prev.flashcards, difficultOnly: !prev.flashcards.difficultOnly },
              }))
            }
          >
            Solo difíciles
          </button>
        </div>
      </header>

      {card ? (
        <div className="card p-6">
          <div className="flip-card cursor-pointer" onClick={() => setFlipped((prev) => !prev)}>
            <div className={`flip-inner ${flipped ? 'flipped' : ''}`}>
              <div className="flip-face rounded-xl bg-slate-800 p-6 flex flex-col justify-center">
                <p className="text-sm text-emerald-300 mb-3">{card.category}</p>
                <p className="text-lg">{card.front}</p>
                <p className="text-xs text-slate-400 mt-5">Pulsa para girar tarjeta</p>
              </div>
              <div className="flip-face flip-back rounded-xl bg-slate-800 p-6 flex flex-col justify-center">
                <p className="text-sm text-emerald-300 mb-3">{card.category}</p>
                <p className="text-lg">{card.back}</p>
                <p className="text-xs text-slate-400 mt-5">Pulsa para volver</p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {ratings.map((rate) => (
              <button key={rate.key} className="btn-ghost" onClick={() => saveAnswer(rate.key)}>{rate.label}</button>
            ))}
          </div>
        </div>
      ) : (
        <div className="card p-6 text-slate-400">No hay tarjetas con el filtro actual.</div>
      )}

      <div className="grid sm:grid-cols-3 gap-3">
        <div className="card p-4">Lo sabía: {stats.sabia}</div>
        <div className="card p-4">Dudé: {stats.dude}</div>
        <div className="card p-4">No lo sabía: {stats.noSabia}</div>
      </div>
    </section>
  );
}
