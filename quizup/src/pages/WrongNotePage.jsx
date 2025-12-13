import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/wrongnote.css";
import bgImage from "../assets/images/quiz_bg.png";

export default function WrongNotePage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <div>잘못된 접근입니다.</div>;

  const { answers, score } = state;

  return (
    <div
      className="scorecard-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <button className="back-btn" onClick={() => navigate(`/stage/${state.stageId}`)}>
        BACK
      </button>

      <div className="scorecard-frame">
        <div className="scorecard-header">
          <div className="scorecard-title">SCORECARD</div>
          <div className="scorecard-count">{score} / 10</div>
        </div>

        <div className="scorecard-list">
          {answers.map((item, index) => (
            <div className="scorecard-row" key={index}>
              {/* 번호 + 정오 표시 */}
              <span className={`number ${item.isCorrect ? "num-correct" : "num-wrong"}`}>
                {index + 1}.
              </span>

              {/* 정답 여부에 따라 UI 다르게 출력 */}
              {item.isCorrect ? (
                <>
                  <span className="circle-correct">○</span>
                  <span className="user-answer">{item.userAnswer}</span>
                </>
              ) : (
                <>
                  <span className="cross-wrong">✕</span>

                  {/* 사용자의 답 → 취소선 */}
                  <span className="user-answer wrong-text">
                    {item.userAnswer}
                  </span>

                  {/* 정답 */}
                  <span className="correct-answer">({item.correctAnswer})</span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
