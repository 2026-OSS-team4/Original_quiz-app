import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Container,
  Segment,
  Header,
  Button,
  List,
  Message,
  Divider,
} from 'semantic-ui-react';

import {
  loadCustomQuizzes,
  addCustomQuiz,
  deleteCustomQuiz,
  shuffle,
} from '../../utils';
import CustomQuizForm from './Form';


const CustomQuiz = ({ onBack, startQuiz }) => {
  const [quizzes, setQuizzes] = useState(() => loadCustomQuizzes());

  const handleAdd = quiz => {
    setQuizzes(addCustomQuiz(quiz));
  };

  const handleDelete = id => {
    setQuizzes(deleteCustomQuiz(id));
  };

  const handlePlay = () => {
    const data = quizzes.map(quiz => ({
      category: '나만의 퀴즈',
      question: quiz.question,
      correct_answer: quiz.options[quiz.answerIndex],
      options: shuffle([...quiz.options]),
    }));

    startQuiz(shuffle(data), quizzes.length * 30);
  };

  return (
    <Container className="custom-quiz-screen">
      <Segment>
        <Button floated="right" icon="home" content="홈으로" onClick={onBack} />
        <Header as="h1">나만의 퀴즈 만들기</Header>
        <Divider />
        <CustomQuizForm onSubmit={handleAdd} />
      </Segment>
      <Segment>
        <Button
          primary
          floated="right"
          icon="play"
          content="내 퀴즈 풀기"
          onClick={handlePlay}
          disabled={quizzes.length === 0}
        />

        <Header as="h2">{`만든 문제 (${quizzes.length})`}</Header>
        {quizzes.length === 0 && (
          <Message info content="아직 만든 문제가 없습니다." />
        )}
        {quizzes.map((quiz, i) => (
          <Segment key={quiz.id}>
            <Button
              floated="right"
              negative
              size="small"
              icon="trash"
              content="삭제"
              onClick={() => handleDelete(quiz.id)}
            />
            <Header as="h3">{`Q${i + 1}. ${quiz.question}`}</Header>
            <List ordered>
              {quiz.options.map((option, j) => (
                <List.Item key={j}>
                  {option}
                  {j === quiz.answerIndex && <b> (정답)</b>}
                </List.Item>
              ))}
            </List>
          </Segment>
        ))}
      </Segment>
      <br />
    </Container>
  );
};

CustomQuiz.propTypes = {
  onBack: PropTypes.func.isRequired,
};

export default CustomQuiz;
CustomQuiz.propTypes = {
  onBack: PropTypes.func.isRequired,
  startQuiz: PropTypes.func.isRequired,
};