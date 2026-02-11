import { useEffect, useMemo, useState } from 'react';

const TOTAL = 100;
const DURATION = 90 * 60;

const categories = [
  ...Array.from({ length: 40 }, () => 'Ley 39/2015 y 40/2015'),
  ...Array.from({ length: 23 }, () => 'Constitución'),
  ...Array.from({ length: 18 }, () => 'Informática'),
  ...Array.from({ length: 19 }, () => 'Resto'),
];

const questions = Array.from({ length: TOTAL }, (_, index) => {
  const correct = (index % 4) + 1;
  return {
    id: index + 1,
    category: categories[index],
    text: `Pregunta ${index + 1} (${categories[index]}). ¿Cuál es la opción correcta?`,
    options: ['Opción A', 'Opción B', 'Opción C', 'Opción D'],
    correct,
  };
});

export default function MockExamPage({ appData, setAppData }) {
  const [remaining, setRemaining] = useState(DURATION);
  const [current, setCurrent] = useState(1);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [finished, setFinished] = useState(null);

  useEffect(() => {
    if (finished) return;
    const timer = setInterval(() => setRemaining((prev) => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, [finished]);

  useEffect(() => {
    if (remaining === 0 && !finished) {
      endExam();
    }
  }, [remaining, finished]);

  const question = questions[current - 1];

  const stats = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    let blank = 0;

    questions.forEach((q) => {
      const ans = answers[q.id];
      if (!ans) blank += 1;
      else if (ans === q.correct) correct += 1;
      else incorrect += 1;
    });

    const score = Number((correct - incorrect * 0.33).toFixed(2));
    return { correct, incorrect, blank, score, passed: score >= 50 };
  }, [answers]);

  const endExam = () => {
    const result = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      ...stats,
    };
    setFinished(result);
    setAppData((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        questionsDone: prev.stats.questionsDone + TOTAL,
        mocksCompleted: prev.stats.mocksCompleted + 1,
      },
      mockHistory: [result, ...prev.mockHistory],
    }));
  };

  const timeText = `${Math.floor(remaining / 60).toString().padStart(2, '0')}:${(remaining % 60)
    .toString()
    .padStart(2, '0')}`;

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-white">Simulacro oficial (100 preguntas)</h2>
        <div className="card px-4 py-2">⏱️ {timeText}</div>
      </header>

      {finished ? (
        <div className="card p-5 space-y-2">
          <h3 className="text-xl font-semibold">Resultado final</h3>
          <p>Nota final: <strong>{finished.score}</strong></p>
          <p>Correctas: {finished.correct}</p>
          <p>Incorrectas: {finished.incorrect}</p>
          <p>En blanco: {finished.blank}</p>
          <p className={finished.passed ? 'text-emerald-400' : 'text-red-400'}>{finished.passed ? 'Aprobado' : 'No aprobado'}</p>
        </div>
      ) : (
        <>
          <div className="card p-5">
            <p className="text-sm text-emerald-300 mb-2">{question.category}</p>
            <h3 className="font-medium mb-4">{question.text}</h3>
            <div className="grid gap-2">
              {question.options.map((option, idx) => {
                const answerId = idx + 1;
                const selected = answers[question.id] === answerId;
                return (
                  <button
                    key={option}
                    className={`text-left p-3 rounded-lg border ${selected ? 'border-emerald-500 bg-emerald-900/30' : 'border-slate-700 bg-slate-800/70'}`}
                    onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: answerId }))}
                  >
                    {String.fromCharCode(65 + idx)}. {option}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="btn-ghost" onClick={() => setCurrent((prev) => Math.max(1, prev - 1))}>Anterior</button>
              <button className="btn-ghost" onClick={() => setCurrent((prev) => Math.min(TOTAL, prev + 1))}>Siguiente</button>
              <button className="btn-secondary" onClick={() => setMarked((prev) => ({ ...prev, [question.id]: !prev[question.id] }))}>
                {marked[question.id] ? 'Quitar revisión' : 'Marcar para revisión'}
              </button>
              <button className="btn-primary ml-auto" onClick={endExam}>Finalizar simulacro</button>
            </div>
          </div>

          <div className="card p-4">
            <h4 className="font-semibold mb-3">Navegación 1-100</h4>
            <div className="grid grid-cols-10 gap-2">
              {questions.map((q) => (
                <button
                  key={q.id}
                  onClick={() => setCurrent(q.id)}
                  className={`text-xs py-2 rounded ${
                    current === q.id
                      ? 'bg-blue-700'
                      : marked[q.id]
                        ? 'bg-amber-600'
                        : answers[q.id]
                          ? 'bg-emerald-700'
                          : 'bg-slate-700'
                  }`}
                >
                  {q.id}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="card p-4">
        <h4 className="font-semibold mb-2">Historial de simulacros</h4>
        {appData.mockHistory.length === 0 ? (
          <p className="text-sm text-slate-400">Aún no hay simulacros guardados.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {appData.mockHistory.slice(0, 5).map((mock) => (
              <li key={mock.id} className="bg-slate-800/70 rounded p-2 flex justify-between">
                <span>{new Date(mock.date).toLocaleString('es-ES')}</span>
                <strong>{mock.score}</strong>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
