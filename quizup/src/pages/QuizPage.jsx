import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/quiz.css";

const QuizPage = () => {
  const navigate = useNavigate();
  const { stageId } = useParams();

  const [questionIndex, setQuestionIndex] = useState(0); 
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("");

  // 10문제 생성 (임시 데이터)
  const questions = Array.from({ length: 10 }).map((_, i) => ({
    question: `문제 예시 ${i + 1}`,
    answer: "정답",
  }));

  // 카테고리 랜덤 지정
  useEffect(() => {
    const categories = ["economy", "science", "history"]; // 카테고리 랜덤으로 넣어둠
    const randomCategory =
      categories[Math.floor(Math.random() * categories.length)];
    setCategory(randomCategory);
  }, []);

  const handleDone = () => {
    if (answer === questions[questionIndex].answer) {
      setScore(score + 1);
    }

    setAnswer("");

    // 마지막 문제일 경우 종료
    if (questionIndex === 9) {
      endQuiz();
    } else {
      setQuestionIndex(questionIndex + 1);
    }
  };

  const handleGiveUp = () => {
    navigate("/stage");
  };

  const endQuiz = () => {
    let stars = 0;

    if (score >= 5 && score <= 5) stars = 1; // 5개 맞추면 별 1개
    else if (score >= 6 && score <= 9) stars = 2; // 6~9개 맞추면 별 2개
    else if (score === 10) stars = 3; // 다 맞추면 별 3개 

    // 저장
    const progress = JSON.parse(localStorage.getItem("progress")) || {};
    progress[stageId] = { stars };
    localStorage.setItem("progress", JSON.stringify(progress));

    alert(`퀴즈 종료! 획득한 별: ${stars}개`);
    navigate("/stage");
  };

  return (
    <div className="quiz-container">
      <button className="back-btn" onClick={handleGiveUp}>
        BACK
      </button>

      <div className="quiz-box">
        {/* ⭐ stageId 정상 표시 */}
        <h2 className="quiz-title">
          {stageId}stage / {category}
        </h2>

        <div className="question-area">
          {questions[questionIndex].question}
        </div>

        <input
          className="answer-input"
          placeholder="정답을 입력하세요."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <div className="btn-group">
          <button className="done-btn" onClick={handleDone}>
            Done
          </button>
          <button className="giveup-btn" onClick={handleGiveUp}>
            Give Up
          </button>
        </div>

        <div className="progress">
          {questionIndex + 1} / 10
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
