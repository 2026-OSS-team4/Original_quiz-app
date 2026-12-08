import shuffle from './shuffle';

const convertMockQuizzes = items =>
  items.map(item => ({
    ...item,
    options:
      item.type === 'ox'
        ? ['O', 'X']
        : shuffle([item.correct_answer, ...item.incorrect_answers]),
  }));

export default convertMockQuizzes;