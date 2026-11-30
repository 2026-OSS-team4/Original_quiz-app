const STORAGE_KEY = 'quizapp.customQuizzes';

export const loadCustomQuizzes = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const quizzes = saved ? JSON.parse(saved) : [];
    return Array.isArray(quizzes) ? quizzes : [];
  
};


const saveCustomQuizzes = quizzes => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(quizzes));
};


export const addCustomQuiz = quiz => {
  const quizzes = [...loadCustomQuizzes(), { ...quiz, id: Date.now() }];
  saveCustomQuizzes(quizzes);
  return quizzes;
};

export const deleteCustomQuiz = id => {
  const quizzes = loadCustomQuizzes().filter(quiz => quiz.id !== id);
  saveCustomQuizzes(quizzes);
  return quizzes;
};