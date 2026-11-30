import React, { useState } from 'react';
import { Button, Modal, Table } from 'semantic-ui-react';
import {
  getWrongAnswerList,
  removeWrongAnswerList,
  clearWrongAnswerList,
} from '../../utils/wrongAnswers';

const WrongAnswer = () => {
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState([]);

  const openNotebook = () => {
    setAnswers(getWrongAnswerList());
    setOpen(true);
  };

  const deleteAnswer = id => {
    setAnswers(removeWrongAnswerList(id));
  };

  const clearAllAnswers = () => {
    clearWrongAnswerList();
    setAnswers([]);
  };

  return (
    <>
      <Button onClick={openNotebook}>오답 노트</Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Modal.Header>오답 노트</Modal.Header>
        <Modal.Content scrolling>
          {answers.length === 0 ? (
            <p>저장된 오답이 없습니다.</p>
          ) : (
            <Table celled stackable>
              <Table.Header>
                <Table.Row>
                  <Table.HeaderCell>문제 / 카테고리</Table.HeaderCell>
                  <Table.HeaderCell>내 답</Table.HeaderCell>
                  <Table.HeaderCell>정답</Table.HeaderCell>
                  <Table.HeaderCell>삭제</Table.HeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {answers.map(item => (
                  <Table.Row key={item.id}>
                    <Table.Cell>
                      <strong>{item.question}</strong>
                      <br />
                      {item.category}
                    </Table.Cell>
                    <Table.Cell>{item.user_answer || '미응답'}</Table.Cell>
                    <Table.Cell>{item.correct_answer}</Table.Cell>
                    <Table.Cell>
                      <Button
                        icon="trash"
                        aria-label="오답 삭제"
                        onClick={() => deleteAnswer(item.id)}
                      />
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          )}
        </Modal.Content>
        <Modal.Actions>
          <Button disabled={answers.length === 0} onClick={clearAllAnswers}>
            전체 삭제
          </Button>
          <Button onClick={() => setOpen(false)}>닫기</Button>
        </Modal.Actions>
      </Modal>
    </>
  );
};

export default WrongAnswer;
