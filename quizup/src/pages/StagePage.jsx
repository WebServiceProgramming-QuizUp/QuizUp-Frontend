import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/stage.css";
import bgImage from "../assets/images/stage_bg.png";

const StagePage = () => {
  const navigate = useNavigate();

  // 스테이지 번호 + 위치 + 별 개수 지정
  const stages = [
    { id: 1, left: "45%", top: "70%", stars: 3 },
    { id: 2, left: "55%", top: "58%", stars: 3 },
    { id: 3, left: "40%", top: "48%", stars: 3 },
    { id: 4, left: "63%", top: "37%", stars: 3 },
    { id: 5, left: "50%", top: "22%", stars: 3 },
  ];

  // ⭐ 별 클릭 시 퀴즈로 이동하도록 변경
  const handleStarClick = (stageId) => {
    const progress = JSON.parse(localStorage.getItem("progress")) || {};

    // Stage 1은 항상 열림
    if (stageId === 1) {
      navigate(`/quiz/${stageId}`);
      return;
    }

    // 이전 스테이지 별이 1개 이상이어야 열림
    const prev = progress[stageId - 1];

    if (!prev || prev.stars < 1) {
      alert("아직 다음 스테이지를 열 수 없습니다!");
      return;
    }

    navigate(`/quiz/${stageId}`);
  };

  return (
    <div
      className="stage-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <button className="mypage-btn" onClick={() => navigate("/mypage")}>
        MY PAGE
      </button>

      <button className="back-btn" onClick={() => navigate("/")}>
        BACK
      </button>

      {/* ⭐ 스테이지 + 별 표시 */}
      {stages.map((stage) => (
        <div
          key={stage.id}
          className="stage-item"
          style={{ left: stage.left, top: stage.top }}
        >
          <div className="stage-circle">{stage.id}</div>

          {/* ⭐⭐ ← 별 누르면 퀴즈 시작 */}
          <div className="stars">
            {Array(stage.stars)
              .fill(0)
              .map((_, i) => (
                <span
                  key={i}
                  className="star"
                  onClick={() => handleStarClick(stage.id)}
                >
                  ⭐
                </span>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StagePage;
