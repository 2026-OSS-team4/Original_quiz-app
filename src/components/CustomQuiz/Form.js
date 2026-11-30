import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Form, Radio, Message } from 'semantic-ui-react';

const EMPTY_OPTIONS = ['', '', '', ''];

const CustomQuizForm = ({ onSubmit }) => {
    const [question, setQuestion] = useState('');
    const [options, setOptions] = useState(EMPTY_OPTIONS);
    const [answerIndex, setAnswerIndex] = useState(null);
    const [error, setError] = useState(null);
    const handleOptionChange = (index, value) => {
        setOptions(options.map((option, i) => (i === index ? value : option)));
    };

    const validate = (trimmedQuestion, trimmedOptions) => {
        if (!trimmedQuestion) return '문제를 입력해 주세요.';
        if (trimmedOptions.some(option => !option)) {
            return '보기 4개를 모두 입력해 주세요.';
        }
        if (new Set(trimmedOptions).size !== trimmedOptions.length) {
            return '보기는 서로 달라야 합니다.';
        } //Set이 중복을 자동으로 버리는 성질을 이용해, 넣기 전 개수와 넣은 후 개수를 비교하는 방식
        if (answerIndex === null) return '정답을 선택해 주세요.';
        return null;
    };

    const handleSubmit = e => {
        e.preventDefault();

        const trimmedQuestion = question.trim();
        const trimmedOptions = options.map(option => option.trim());

        const message = validate(trimmedQuestion, trimmedOptions);
        if (message) {
            setError(message);
            return;
        }

        onSubmit({
            question: trimmedQuestion,
            options: trimmedOptions,
            answerIndex,
        });

        setQuestion('');
        setOptions(EMPTY_OPTIONS);
        setAnswerIndex(null);
        setError(null);
    };

    return (
        <Form onSubmit={handleSubmit} error={Boolean(error)}>
            <Form.Input
                label="문제"
                placeholder="문제를 입력하세요"
                value={question}
                onChange={(e, { value }) => setQuestion(value)}
            />
            {options.map((option, i) => (
                <Form.Group key={i}>
                    <Form.Field width={3}>
                        <Radio
                            label="정답"
                            name="answer"
                            checked={answerIndex === i}
                            onChange={() => setAnswerIndex(i)}
                        />
                    </Form.Field>
                    <Form.Input
                        width={13}
                        placeholder={`보기 ${i + 1}`}
                        value={option}
                        onChange={(e, { value }) => handleOptionChange(i, value)}
                    />
                </Form.Group>
            ))}
            <Message error content={error} />
            <Form.Button primary content="문제 추가" />
        </Form>
    );
};

CustomQuizForm.propTypes = {
    onSubmit: PropTypes.func.isRequired,
};

export default CustomQuizForm;