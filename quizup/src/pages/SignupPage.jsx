import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/signup.css";
import bgImage from "../assets/images/login_bg.png";

const SignupPage = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    if (!name || !id || !password) {
      alert("모든 값을 입력해주세요!");

      localStorage.setItem("username", name);

      
      return;
    }

    alert("회원가입 성공!");
    navigate("/stage");
  };

  return (
    <div
      className="signup-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* BACK 버튼 (왼쪽 하단 고정) */}
      <button className="back-btn" onClick={() => navigate("/")}>
        BACK
      </button>

      <div className="signup-box">
        <input
          type="text"
          placeholder="name"
          className="signup-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="id"
          className="signup-input"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <input
          type="password"
          placeholder="password"
          className="signup-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="signup-btn" onClick={handleSignup}>
          SIGN UP
        </button>
      </div>
    </div>
  );
};

export default SignupPage;
