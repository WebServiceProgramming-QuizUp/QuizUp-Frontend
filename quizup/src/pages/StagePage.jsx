import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/stage.css";
import bgImage from "../assets/images/stage_bg.png";

const SUB_COUNT = 5;

const StagePage = () => {
  const navigate = useNavigate();
  const params = useParams();

  const stageId = useMemo(() => {
    const n = Number(params.stageId);
    return Number.isFinite(n) && n > 0 ? n : 1;
  }, [params.stageId]);

  // 스테이지(=서브스테이지) 위치
  const subs = useMemo(
    () => [
      { subId: 1, left: "45%", top: "70%" },
      { subId: 2, left: "55%", top: "58%" },
      { subId: 3, left: "40%", top: "48%" },
      { subId: 4, left: "63%", top: "37%" },
      { subId: 5, left: "50%", top: "22%" },
    ],
    []
  );

  const [progress, setProgress] = useState({});

  useEffect(() => {
    const p = JSON.parse(localStorage.getItem("progress")) || {};
    setProgress(p);
  }, [stageId]);

  const getStars = (sId, subId) => {
    const p = progress?.[sId]?.[subId];
    return p?.stars ?? 0;
  };

  // 서브스테이지 잠금 규칙
  const isSubUnlocked = (subId) => {
    // 1-1은 항상 열림
    if (subId === 1) return true;

    // 이전 서브스테이지 별 1개 이상이면 열림
    const prevStars = getStars(stageId, subId - 1);
    return prevStars >= 1;
  };

  // 스테이지 잠금 규칙 (2스테이지 이상 들어갈 때)
  const isStageUnlocked = (sId) => {
    if (sId === 1) return true;

    // 이전 스테이지의 마지막(…-5) 별 1개 이상이면 다음 스테이지 열림
    const prevLastStars = getStars(sId - 1, SUB_COUNT);
    return prevLastStars >= 1;
  };

  const handleSubClick = (subId) => {
  if (!isStageUnlocked(stageId)) {
    alert("아직 이전 스테이지를 완료하지 않았습니다!");
    navigate(`/stage/${stageId - 1}`);
    return;
  }

  if (!isSubUnlocked(subId)) {
    alert("이전 스테이지에서 ⭐ 1개 이상 획득해야 열립니다!");
    return;
  }
  navigate(`/quiz/${stageId}/${subId}`);

};
  const goNextStage = () => {
    // 현재 stage의 마지막 sub가 별1 이상이면 다음 stage 이동 가능
    const lastStars = getStars(stageId, SUB_COUNT);
    if (lastStars < 1) {
      alert(`${stageId}-${SUB_COUNT}에서 ⭐ 1개 이상 얻어야 다음 스테이지가 열립니다!`);
      return;
    }
    navigate(`/stage/${stageId + 1}`);
  };

  return (
    <div className="stage-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <button className="mypage-btn" onClick={() => navigate("/mypage")}>
        MY PAGE
      </button>

      <button className="back-btn" onClick={() => navigate("/")}>
        BACK
      </button>

      {/* ✅ 다음 스테이지 버튼(열리면 보여주기) */}
      {getStars(stageId, SUB_COUNT) >= 1 && (
        <button className="nextstage-btn" onClick={goNextStage}>
          NEXT STAGE
        </button>
      )}

      {subs.map((item) => {
        const stars = getStars(stageId, item.subId);
        const locked = !isSubUnlocked(item.subId) || !isStageUnlocked(stageId);

        return (
          <div
            key={item.subId}
            className={`stage-item ${locked ? "locked" : ""}`}
            style={{ left: item.left, top: item.top }}
          >
            {/* 숫자 박스 클릭해야 퀴즈 이동 */}
            <button
              type="button"
              className="stage-circle"
              onClick={() => handleSubClick(item.subId)}
              aria-label={`${stageId}-${item.subId} stage`}
            >
              {item.subId}
            </button>

            {/* 별은 결과 표시만(0이면 숨김) */}
            <div className={`stars ${stars === 0 ? "hidden" : ""}`} aria-hidden="true">
              {"⭐".repeat(stars)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StagePage;
