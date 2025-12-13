import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/mypage.css";
import bgImage from "../assets/images/quiz_bg.png";
import frameImg from "../assets/images/mypage_frame.png";

const LEVELS = [
  { name: "초등학생", min: 0, max: 9, icon: "🐣" },
  { name: "중학생", min: 10, max: 29, icon: "👦" },
  { name: "고등학생", min: 30, max: 59, icon: "🧑‍🎓" },
  { name: "대학생", min: 60, max: 99, icon: "🎓" },
  { name: "대학원생", min: 100, max: 139, icon: "👨‍🏫" },
  { name: "교수", min: 140, max: 9999, icon: "👨‍💼" },
];

const MyPage = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("-");
  const [totalStars, setTotalStars] = useState(0);

  const currentLevel = useMemo(() => {
    const lvl = LEVELS.find((l) => totalStars >= l.min && totalStars <= l.max);
    return lvl || LEVELS[0];
  }, [totalStars]);

  const MAX_STARS = 140;

  const progressPercent = useMemo(() => {
    const p = (totalStars / MAX_STARS) * 100;
    return Math.max(0, Math.min(100, p));
  }, [totalStars]);

  useEffect(() => {
    // 이름(회원가입 시 localStorage 저장해두면 됨)
    const savedName =
      localStorage.getItem("username") ||
      localStorage.getItem("name") ||
      "-";
    setUsername(savedName);

    // 별 합산 (stage -> subStage -> stars)
    const progress = JSON.parse(localStorage.getItem("progress")) || {};
    let sum = 0;

    Object.values(progress).forEach((stageObj) => {
      if (!stageObj) return;
      Object.values(stageObj).forEach((subObj) => {
        sum += subObj?.stars ?? 0;
      });
    });

    setTotalStars(sum);
  }, []);

  return (
    <div className="mypage-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <button className="back-btn" onClick={() => navigate("/stage/1")}>BACK</button>

      <div className="mypage-frame">
        <img className="frame-image" src={frameImg} alt="frame" />

        {/* 프로필 */}
        <div className="profile-section">
          <div className="profile-circle">{currentLevel.icon}</div>
          <div className="profile-name">{username}</div>
        </div>

        {/* STAR POINTS */}
        <div className="star-section">
          STAR POINTS ⭐ <span className="star-count">{totalStars}</span>
        </div>

        {/* MY RANK UP */}
        <div className="rankup-title">MY RANK UP</div>

        {/* 게이지 */}
        <div className="progress-bar-outline">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        {/* 레벨 목록 */}
        <div className="rank-labels">
          {LEVELS.map((lvl) => (
            <div key={lvl.name} className="rank-item">
              <div style={{ fontSize: 18 }}>{lvl.icon}</div>
              <div>{lvl.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyPage;
