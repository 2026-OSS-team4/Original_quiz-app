import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Container,
  Segment,
  Item,
  Dropdown,
  Divider,
  Button,
  Message,
} from 'semantic-ui-react';

import {
  CATEGORIES,
  NUM_OF_QUESTIONS,
  QUESTIONS_TYPE,
  COUNTDOWN_TIME,
} from '../../constants';
import { shuffle, convertEconomyQuizzes, convertMockQuizzes } from '../../utils'; 
import Offline from '../Offline';
import WrongAnswer from '../WrongAnswers';

const MOCK_API = 'https://6ae2ab73bbb54129229a3a40.mockapi.io/api/oss';
const ECONOMY_API =
  'https://api.odcloud.kr/api/15131287/v1/uddi:28b321b1-0351-4451-956c-8e197151877f';
const QUIZ_SOURCES = {
  economy: {
    url:
      process.env.NODE_ENV === 'production'
        ? '/api/quiz'
        : `${ECONOMY_API}?page=1&perPage=1000&serviceKey=${process.env.REACT_APP_QUIZ_API_KEY}`,
    pick: data => data.data,
    convert: convertEconomyQuizzes,
  },
  sangsik: {
    url: `${MOCK_API}/sangsik`,
    pick: data => data,
    convert: convertMockQuizzes,
  },
  sajasung: {
    url: `${MOCK_API}/sajasung`,
    pick: data => data,
    convert: convertMockQuizzes,
  },
  handong: {
  url: 'https://6adea6dd4e88f1bba4a53a30.mockapi.io/handongQuiz',
  pick: data => data,
  convert: convertMockQuizzes,
},
};



const Main = ({ startQuiz, openCustomQuiz }) => {
  const [category, setCategory] = useState('handong');
  const [numOfQuestions, setNumOfQuestions] = useState(5);
  const [questionsType, setQuestionsType] = useState('0');
  const [countdownTime, setCountdownTime] = useState({
    hours: 0,
    minutes: 120,
    seconds: 0,
  });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [offline, setOffline] = useState(false);

  const handleTimeChange = (e, { name, value }) => {
    setCountdownTime({ ...countdownTime, [name]: value });
  };

  let allFieldsSelected = false;
  if (
    category &&
    numOfQuestions &&
    questionsType &&
    (countdownTime.hours || countdownTime.minutes || countdownTime.seconds)
  ) {
    allFieldsSelected = true;
  }

  const fetchData = () => {
    setProcessing(true);

    if (error) setError(null);

    const source = QUIZ_SOURCES[category];

    fetch(source.url)
      .then(respone => respone.json())
      .then(data =>
        setTimeout(() => {
          const rawList = source.pick(data);

          if (!Array.isArray(rawList)) {
            setProcessing(false);
            setError({
              message: '퀴즈를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.',
            });

            return;
          }

          const converted = source.convert(rawList);
          const quizzes = shuffle(
            questionsType === '0'
              ? converted
              : converted.filter(quiz => quiz.type === questionsType)
          );
          if (quizzes.length < numOfQuestions) {
            setProcessing(false);
            setError({
              message: `문제가 ${quizzes.length}개뿐입니다. 문제 수를 줄여 주세요.`,
            });

            return;
          }

          setProcessing(false);
          startQuiz(
            quizzes.slice(0, numOfQuestions),
            countdownTime.hours + countdownTime.minutes + countdownTime.seconds
          );
        }, 1000)
      )
      .catch(error =>
        setTimeout(() => {
          if (!navigator.onLine) {
            setOffline(true);
          } else {
            setProcessing(false);
            setError(error);
          }
        }, 1000)
      );
  };

  if (offline) return <Offline />;

  return (
    <Container className="quiz-screen">
      <Segment>
        <Item.Group divided>
          <Item>
            <Item.Image src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpntPTQoRom1a95JXRUCRSc1LJAGujtuqWfhHLVYR_JQ&s=10" alt="한동대학교 로고" />
            <Item.Content>
              <Item.Header>
                <h1>HanstQuiz: 한동 적응 능력 평가</h1>
                <p class="explain">한동대학교 학생들을 위한 적응 능력 평가 퀴즈입니다. 아래의 옵션을 선택하고 "Play Now" 버튼을 눌러 퀴즈를 시작하세요.</p>
              </Item.Header>
              {error && (
                <Message error onDismiss={() => setError(null)}>
                  <Message.Header>Error!</Message.Header>
                  {error.message}
                </Message>
              )}
              <Divider />
              <Item.Meta>
                <p>퀴즈 카테고리를 선택해주세요.</p>
                <Dropdown
                  fluid
                  selection
                  name="category"
                  placeholder="Select Quiz Category"
                  header="Select Quiz Category"
                  options={CATEGORIES}
                  value={category}
                  onChange={(e, { value }) => setCategory(value)}
                  disabled={processing}
                />
                <br />
                <p>퀴즈 문제 수를 선택해주세요.</p>
                <Dropdown
                  fluid
                  selection
                  name="numOfQ"
                  placeholder="Select No. of Questions"
                  header="Select No. of Questions"
                  options={NUM_OF_QUESTIONS}
                  value={numOfQuestions}
                  onChange={(e, { value }) => setNumOfQuestions(value)}
                  disabled={processing}
                />
                <br />
                <p>퀴즈 유형을 선택해주세요.</p>
                <Dropdown
                  fluid
                  selection
                  name="type"
                  placeholder="Select Questions Type"
                  header="Select Questions Type"
                  options={QUESTIONS_TYPE}
                  value={questionsType}
                  onChange={(e, { value }) => setQuestionsType(value)}
                  disabled={processing}
                />
                <br />
                <p>카운트다운 시간을 선택해주세요.</p>
                <Dropdown
                  search
                  selection
                  name="hours"
                  placeholder="Select Hours"
                  header="Select Hours"
                  options={COUNTDOWN_TIME.hours}
                  value={countdownTime.hours}
                  onChange={handleTimeChange}
                  disabled={processing}
                />
                <Dropdown
                  search
                  selection
                  name="minutes"
                  placeholder="Select Minutes"
                  header="Select Minutes"
                  options={COUNTDOWN_TIME.minutes}
                  value={countdownTime.minutes}
                  onChange={handleTimeChange}
                  disabled={processing}
                />
                <Dropdown
                  search
                  selection
                  name="seconds"
                  placeholder="Select Seconds"
                  header="Select Seconds"
                  options={COUNTDOWN_TIME.seconds}
                  value={countdownTime.seconds}
                  onChange={handleTimeChange}
                  disabled={processing}
                />
              </Item.Meta>
              <Divider />
              <Item.Extra className="main-actions">
                <Button
                  primary
                  size="big"
                  icon="play"
                  labelPosition="left"
                  content={processing ? 'Processing...' : 'Play Now'}
                  onClick={fetchData}
                  disabled={!allFieldsSelected || processing}
                />
                <Button
                  size="big"
                  icon="pencil"
                  labelPosition="left"
                  content="나만의 퀴즈"
                  onClick={openCustomQuiz}
                  disabled={processing}
                />
                <WrongAnswer />
              </Item.Extra>
            </Item.Content>
          </Item>
        </Item.Group>
      </Segment>
      <br />
    </Container>
  );
};

Main.propTypes = {
  startQuiz: PropTypes.func.isRequired,
  openCustomQuiz: PropTypes.func.isRequired,
};

export default Main;
