import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/mypage.css";
import bgImage from "../assets/images/quiz_bg.png";
import frameImage from "../assets/images/mypage_frame.png"; 

// 레벨 아이콘
const levelIcons = {
  elementary: "🐣",
  middle: "🐥",
  high: "🧑‍🎓",
  college: "🎓",
  graduate: "👨‍🏫",
  professor: "🧑‍🏫"
};

// 레벨 기준
const levelStages = [
  { name: "초등학생", min: 0, max: 9, key: "elementary" },
  { name: "중학생", min: 10, max: 29, key: "middle" },
  { name: "고등학생", min: 30, max: 59, key: "high" },
  { name: "대학생", min: 60, max: 99, key: "college" },
  { name: "대학원생", min: 100, max: 139, key: "graduate" },
  { name: "교수", min: 140, max: 9999, key: "professor" }
];

const MyPage = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("-");
  const [totalStars, setTotalStars] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(levelStages[0]);
  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    // 🔹 회원가입 name 불러오기
    const savedName = localStorage.getItem("username");
    if (savedName) setUsername(savedName);

    // 🔹 별 점수 계산
    const progress = JSON.parse(localStorage.getItem("progress")) || {};
    let starSum = 0;
    Object.values(progress).forEach(s => (starSum += s.stars));
    setTotalStars(starSum);

    // 🔹 현재 레벨 찾기
    const level = levelStages.find(
      lvl => starSum >= lvl.min && starSum <= lvl.max
    );
    setCurrentLevel(level);

    // 🔹 레벨 내에서 게이지 %
    const percent =
      ((starSum - level.min) / (level.max - level.min)) * 100;
    setProgressPercent(Math.min(percent, 100));
  }, []);

  return (
    <div className="mypage-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <button className="back-btn" onClick={() => navigate("/stage")}>BACK</button>

      {/* 프레임 전체 */}
      <div className="mypage-frame">
        <img src={frameImage} className="frame-image" alt="mypage frame"/>

        {/* 프로필 아이콘 + 이름 */}
        <div className="profile-section">
          <div className="profile-circle">
            {levelIcons[currentLevel.key]}
          </div>
          <div className="profile-name">{username}</div>
        </div>

        {/* 별 포인트 */}
        <div className="star-section">
          STAR POINTS ⭐ <span className="star-count">{totalStars}</span>
        </div>

        {/* 레벨 진행도 */}
        <div className="rankup-title">MY RANK UP</div>

        <div className="progress-bar-outline">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* 레벨 표시 */}
        <div className="rank-labels">
          {levelStages.map((lvl) => (
            <div key={lvl.key} className="rank-item">
              {levelIcons[lvl.key]}
              <div>{lvl.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyPage;
