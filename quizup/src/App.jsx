import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import StagePage from "./pages/StagePage";
import QuizPage from "./pages/QuizPage";
import WrongNotePage from "./pages/WrongNotePage";
import MyPage from "./pages/MyPage";

function App() {

  useEffect(() => {
    // 데모 영상용: 앱 실행 시마다 진행도 초기화
    localStorage.removeItem("progress");

    // 선택 사항
    // 이름도 매번 새로 하고 싶으면 아래도 활성화
    localStorage.removeItem("username");

    console.log("🔁 DEMO MODE: progress reset");
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* /stage → 1스테이지 */}
        <Route path="/stage" element={<Navigate to="/stage/1" replace />} />
        <Route path="/stage/:stageId" element={<StagePage />} />

        {/* 퀴즈 */}
        <Route path="/quiz/:stageId/:subStageId" element={<QuizPage />} />
        <Route
          path="/quiz/:stageId/:subStageId/wrong"
          element={<WrongNotePage />}
        />

        <Route path="/mypage" element={<MyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
