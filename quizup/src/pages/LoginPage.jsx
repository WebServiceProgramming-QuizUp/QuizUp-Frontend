import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import bgImage from "../assets/images/login_bg.png"; // 배경 이미지 이름 변경 가능

const LoginPage = () => {
  const navigate = useNavigate();

  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // 로그인 검증 로직 (추후 API 연결)
    navigate("/stage"); // 테스트용: 로그인 성공 시 stage 이동
  };

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1 className="login-title">QuizUp</h1>

      <input
        type="text"
        placeholder="id"
        className="login-input"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <input
        type="password"
        placeholder="password"
        className="login-input"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="start-btn" onClick={handleLogin}>
        START
      </button>

      <button className="signup-btn" onClick={() => navigate("/signup")}>
        SIGN UP
      </button>
    </div>
  );
};

export default LoginPage;
