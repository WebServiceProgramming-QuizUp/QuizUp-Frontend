import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/quiz.css";

/* ======================
   1. 서브스테이지 → 카테고리
====================== */
const SUB_STAGE_CATEGORY = {
  1: "common",
  2: "economy",
  3: "science",
  4: "history",
  5: "common",
};

/* ======================
   2. 카테고리별 문제
====================== */
const QUESTIONS = {
  common: [
    { q: "대한민국 헌법 제1조 1항의 내용은?", a: "대한민국은 민주공화국이다" },
    { q: "1인당 국민소득을 나타내는 지표는?", a: "GNI" },
    { q: "UN의 정식 명칭은?", a: "국제연합" },
    { q: "세계에서 면적이 가장 큰 나라는?", a: "러시아" },
    { q: "비트코인은 어떤 기술을 기반으로 하는가?", a: "블록체인" },
    { q: "지구 대기 성분 중 가장 많은 것은?", a: "질소" },
    { q: "대한민국 국회의원 임기는?", a: "4년" },
    { q: "올림픽은 몇 년마다 열리는가?", a: "4년" },
    { q: "시흥시에 위치한 대표적인 인공 호수는?", a: "시화호" },
    { q: "시흥시는 어느 해안과 인접해 있는가?", a: "서해안" },
  ],
  economy: [
    { q: "기준금리를 결정하는 기관은?", a: "한국은행" },
    { q: "인플레이션의 반대 개념은?", a: "디플레이션" },
    { q: "GDP는 무엇의 약자인가?", a: "국내총생산" },
    { q: "수요 증가 시 가격은?", a: "상승" },
    { q: "시흥시가 포함된 경제자유구역은?", a: "시화MTV" },
    { q: "독점 시장의 특징은?", a: "단일공급자" },
    { q: "환율 상승 시 수입물가는?", a: "상승" },
    { q: "주식 급락 시 발동 제도는?", a: "서킷브레이커" },
    { q: "확장 재정 정책은 무엇을 줄이는가?", a: "세금" },
    { q: "시흥·안산·화성 산업벨트는?", a: "반월시화산업단지" },
  ],
  science: [
    { q: "DNA 이중나선 구조 발견자는?", a: "왓슨과 크릭" },
    { q: "원자번호 기준은?", a: "양성자수" },
    { q: "시화호의 원래 목적은?", a: "농업용수" },
    { q: "빛의 속도는?", a: "300000" },
    { q: "지구 자전 주기는?", a: "24" },
    { q: "pH 7은?", a: "중성" },
    { q: "시흥 거북섬의 발전 방식은?", a: "조력발전" },
    { q: "전류 단위는?", a: "암페어" },
    { q: "뉴턴 제3법칙은?", a: "작용반작용" },
    { q: "태양에너지는?", a: "재생에너지" },
  ],
  history: [
    { q: "대한민국 제1대 대통령은?", a: "이승만" },
    { q: "조선 신분제 최하층은?", a: "천민" },
    { q: "조선시대 시흥은 어느 군?", a: "안산군" },
    { q: "삼국 통일 국가는?", a: "신라" },
    { q: "대한민국 정부 수립 연도는?", a: "1948" },
    { q: "광복절은 무엇을 기념?", a: "해방" },
    { q: "임시정부 초대 대통령은?", a: "이승만" },
    { q: "시흥 지명 사용 시작 시대는?", a: "조선시대" },
    { q: "고려 건국 왕은?", a: "왕건" },
    { q: "훈민정음 창제 왕은?", a: "세종대왕" },
  ],
};

/* ======================
   별 계산
====================== */
const calcStars = (score) => {
  if (score === 10) return 3;
  if (score >= 6) return 2;
  if (score >= 5) return 1;
  return 0;
};

export default function QuizPage() {
  const { stageId, subStageId } = useParams();
  const navigate = useNavigate();

  const subId = Number(subStageId);
  const category = SUB_STAGE_CATEGORY[subId] || "common";
  const questions = useMemo(() => QUESTIONS[category], [category]);

  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [finalStars, setFinalStars] = useState(0);
  const [answerHistory, setAnswerHistory] = useState([]);

  const TOTAL_TIME = 600;
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

  const current = questions[idx];

  /* ======================
     ⭐ 진행도 저장 (단일 책임)
  ====================== */
  const saveProgress = useCallback(
    (stars) => {
      const progress = JSON.parse(localStorage.getItem("progress")) || {};
      if (!progress[stageId]) progress[stageId] = {};
      progress[stageId][subStageId] = { stars };
      localStorage.setItem("progress", JSON.stringify(progress));
    },
    [stageId, subStageId]
  );

  /* ======================
     ⭐ 퀴즈 종료 처리
  ====================== */
  const finishQuiz = useCallback(
    (finalScore) => {
      const stars = calcStars(finalScore);
      saveProgress(stars);
      setFinalStars(stars);
      setShowResult(true);
    },
    [saveProgress]
  );

  /* ======================
     타임오버
  ====================== */
  useEffect(() => {
    if (showResult) return;

    if (timeLeft <= 0) {
      finishQuiz(score);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, showResult, score, finishQuiz]);

  /* ======================
     다음 문제
  ====================== */
  const handleNext = () => {
    const isCorrect = answer.trim() === current.a;
    const nextScore = score + (isCorrect ? 1 : 0);

    setAnswerHistory((prev) => [
      ...prev,
      {
        number: idx + 1,
        question: current.q,
        correctAnswer: current.a,
        userAnswer: answer.trim(),
        isCorrect,
      },
    ]);

    if (idx === 9) {
      setScore(nextScore);
      finishQuiz(nextScore);
      return;
    }

    setScore(nextScore);
    setIdx(idx + 1);
    setAnswer("");
  };

  return (
    <div className="quiz-container">
      <div className="stage-label">{stageId} stage</div>

      <div className="timer">
        ⏰ {Math.floor(timeLeft / 60)}:
        {(timeLeft % 60).toString().padStart(2, "0")}
      </div>

      <div className="quiz-box">
        <div className="quiz-title">
          {stageId}-{subStageId} stage / {category}
        </div>

        <div className="question-area">{current.q}</div>

        <input
          className="answer-input"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="정답을 입력하세요"
          disabled={showResult}
        />

        <div className="btn-group">
          <button className="done-btn" onClick={handleNext} disabled={showResult}>
            Done
          </button>
          <button className="giveup-btn" onClick={() => navigate(`/stage/${stageId}`)}>
            Give Up
          </button>
        </div>

        <div className="progress">{idx + 1} / 10</div>
      </div>

      {showResult && (
        <div className="result-modal-overlay">
          <div className="result-modal">
            <h2>{timeLeft <= 0 ? "⏰ Time Over!" : "🎉 Stage Complete!"}</h2>

            <p className="result-score">
              총 <strong>10문제</strong> 중 <strong>{score}</strong>문제 정답
            </p>

            <div className="result-stars">
              {Array.from({ length: finalStars }).map((_, i) => (
                <span key={i}>⭐</span>
              ))}
              {Array.from({ length: 3 - finalStars }).map((_, i) => (
                <span key={i}>☆</span>
              ))}
            </div>

            <button
              className="result-confirm-btn"
              onClick={() => navigate(`/stage/${stageId}`)}
            >
              확인
            </button>

            <button
              className="result-scorecard-btn"
              onClick={() =>
                navigate(`/quiz/${stageId}/${subStageId}/wrong`, {
                  state: {
                    answers: answerHistory,
                    score,
                    stageId,
                    subStageId,
                  },
                })
              }
            >
              틀린 문제 확인하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
