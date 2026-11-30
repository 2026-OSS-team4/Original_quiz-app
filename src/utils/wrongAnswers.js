const STORAGE_KEY = 'quiz-app-wrong-answers';

const normalize = value =>
  String(value || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();

const makeId = item =>
  `${normalize(item.category)}::${normalize(item.question)}`;

export const getWrongAnswerList = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved)
      ? saved.map(item => ({ ...item, id: item.id || makeId(item) }))
      : [];
  } catch (error) {
    return [];
  }
};

export const saveWrongAnswerList = questionsAndAnswers => {
  const unique = new Map(
    getWrongAnswerList().map(item => [item.id || makeId(item), item])
  );

  questionsAndAnswers
    .filter(item => item.point === 0)
    .forEach(item => {
      const wrongAnswer = {
        question: item.question,
        user_answer: item.user_answer,
        correct_answer: item.correct_answer,
        category: item.category || '카테고리 없음',
      };
      const id = makeId(wrongAnswer);

      if (!unique.has(id)) unique.set(id, { ...wrongAnswer, id });
    });

  const result = [...unique.values()];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  return result;
};

export const removeWrongAnswerList = id => {
  const result = getWrongAnswerList().filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  return result;
};

export const clearWrongAnswerList = () => {
  localStorage.removeItem(STORAGE_KEY);
};
