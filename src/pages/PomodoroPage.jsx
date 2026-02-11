import { useEffect, useMemo, useRef, useState } from 'react';

const MODE_LABEL = {
  study: 'Estudio',
  shortBreak: 'Descanso corto',
  longBreak: 'Descanso largo',
};

export default function PomodoroPage({ appData, setAppData }) {
  const [running, setRunning] = useState(false);
  const beepCtx = useRef(null);

  const pomodoro = appData.pomodoro;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setAppData((prev) => {
        const curr = prev.pomodoro;
        if (curr.remainingSeconds <= 1) {
          const nextState = switchMode(curr);
          if (curr.mode === 'study') {
            prev = {
              ...prev,
              stats: {
                ...prev.stats,
                pomodoroSessions: prev.stats.pomodoroSessions + 1,
              },
            };
          }
          if (nextState.playSound && curr.soundEnabled) playBeep(beepCtx);
          return {
            ...prev,
            pomodoro: {
              ...nextState,
            },
          };
        }
        return {
          ...prev,
          pomodoro: {
            ...curr,
            remainingSeconds: curr.remainingSeconds - 1,
          },
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, setAppData]);

  const applyDuration = (field, value) => {
    const minutes = Math.max(1, Number(value) || 1);
    setAppData((prev) => {
      const updated = {
        ...prev.pomodoro,
        [field]: minutes,
      };
      if ((field === 'study' && updated.mode === 'study') || (field === 'shortBreak' && updated.mode === 'shortBreak') || (field === 'longBreak' && updated.mode === 'longBreak')) {
        updated.remainingSeconds = minutes * 60;
      }
      return {
        ...prev,
        pomodoro: updated,
      };
    });
  };

  const resetCurrent = () => {
    const minutes = getMinutesByMode(pomodoro, pomodoro.mode);
    setAppData((prev) => ({
      ...prev,
      pomodoro: {
        ...prev.pomodoro,
        remainingSeconds: minutes * 60,
      },
    }));
    setRunning(false);
  };

  const mmss = useMemo(() => {
    const m = Math.floor(pomodoro.remainingSeconds / 60).toString().padStart(2, '0');
    const s = (pomodoro.remainingSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }, [pomodoro.remainingSeconds]);

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-white">Pomodoro inteligente</h2>
      </header>
      <div className="card p-5 space-y-5">
        <div className="grid sm:grid-cols-3 gap-3">
          <label className="text-sm">Estudio (min)
            <input className="input mt-1 w-full" type="number" value={pomodoro.study} min={1} onChange={(e) => applyDuration('study', e.target.value)} />
          </label>
          <label className="text-sm">Descanso corto (min)
            <input className="input mt-1 w-full" type="number" value={pomodoro.shortBreak} min={1} onChange={(e) => applyDuration('shortBreak', e.target.value)} />
          </label>
          <label className="text-sm">Descanso largo (min)
            <input className="input mt-1 w-full" type="number" value={pomodoro.longBreak} min={1} onChange={(e) => applyDuration('longBreak', e.target.value)} />
          </label>
        </div>

        <div className="text-center py-6 bg-slate-800/70 rounded-xl">
          <p className="text-sm text-slate-300">Modo actual: {MODE_LABEL[pomodoro.mode]}</p>
          <p className="text-6xl font-bold text-emerald-400 mt-2">{mmss}</p>
          <p className="text-slate-400 mt-2">Sesiones completadas: {pomodoro.completedSessions}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" onClick={() => setRunning((prev) => !prev)}>{running ? 'Pausar' : 'Iniciar'}</button>
          <button className="btn-ghost" onClick={resetCurrent}>Reiniciar bloque</button>
          <label className="flex items-center gap-2 text-sm px-3 py-2 bg-slate-800 rounded-lg">
            <input
              type="checkbox"
              checked={pomodoro.soundEnabled}
              onChange={(e) =>
                setAppData((prev) => ({
                  ...prev,
                  pomodoro: { ...prev.pomodoro, soundEnabled: e.target.checked },
                }))
              }
            />
            Sonido al finalizar
          </label>
        </div>
      </div>
    </section>
  );
}

function switchMode(curr) {
  const newCycle = curr.mode === 'study' ? curr.cycle + 1 : curr.cycle;
  let nextMode = 'study';
  if (curr.mode === 'study') {
    nextMode = newCycle % 4 === 0 ? 'longBreak' : 'shortBreak';
  }
  const minutes = nextMode === 'study' ? curr.study : nextMode === 'shortBreak' ? curr.shortBreak : curr.longBreak;
  return {
    ...curr,
    mode: nextMode,
    cycle: newCycle,
    completedSessions: curr.mode === 'study' ? curr.completedSessions + 1 : curr.completedSessions,
    remainingSeconds: minutes * 60,
    playSound: true,
  };
}

function getMinutesByMode(pomodoro, mode) {
  if (mode === 'study') return pomodoro.study;
  if (mode === 'shortBreak') return pomodoro.shortBreak;
  return pomodoro.longBreak;
}

function playBeep(ctxRef) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!ctxRef.current) ctxRef.current = new AudioCtx();
  const ctx = ctxRef.current;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = 880;
  gain.gain.value = 0.08;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.2);
}
