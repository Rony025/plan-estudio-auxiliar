export const defaults = {
  appData: {
    startDate: new Date().toISOString(),
    completedDays: 0,
    checklist: {
      temaNuevo: false,
      test: false,
      repaso: false,
      informatica: false,
    },
    stats: {
      questionsDone: 0,
      mocksCompleted: 0,
      pomodoroSessions: 0,
    },
    topicStatus: {},
    topicNotes: {},
    errorNotebook: [],
    pomodoro: {
      study: 25,
      shortBreak: 5,
      longBreak: 15,
      cycle: 0,
      completedSessions: 0,
      mode: 'study',
      remainingSeconds: 25 * 60,
      soundEnabled: false,
    },
    mockHistory: [],
    flashcards: {
      answers: {},
      difficultOnly: false,
    },
  },
};
