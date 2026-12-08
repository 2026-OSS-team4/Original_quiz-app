import shuffle from './shuffle';

const OX_OPTIONS = ['O', 'X'];

const convertOne = item => {
  const isOX = item['구분'] === 'OX퀴즈';
  const answerNumber = parseInt(item['정답'], 10);
  const choices = isOX
    ? OX_OPTIONS
    : [item['보기1'], item['보기2'], item['보기3'], item['보기4']];

  return {
    category: '시사경제',
    type: isOX ? 'ox' : 'multiple',
    question: item['문제내용'],
    correct_answer: choices[answerNumber - 1],
    options: isOX ? [...OX_OPTIONS] : shuffle([...choices]),
    explanation: item['해설'],
  };
};

const convertEconomyQuizzes = items =>
  items
    .map(convertOne)
    .filter(quiz => quiz.correct_answer && quiz.options.every(Boolean));

export default convertEconomyQuizzes;