import { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";

const allScenarios = [
  {
    npc: "괜찮아.",
    analysis: ["거짓말 확률 91%", "불안 감지", "도움 요청 가능성 있음"],
    choices: [
      { text: "공감한다", type: "empathy" },
      { text: "무시한다", type: "avoid" },
      { text: "농담한다", type: "light" },
    ],
  },
  {
    npc: "너 편한 대로 해.",
    analysis: ["불만 감지", "진심과 반대되는 표현", "관계 긴장도 상승"],
    choices: [
      { text: "솔직히 묻는다", type: "empathy" },
      { text: "그냥 넘긴다", type: "avoid" },
      { text: "장난친다", type: "light" },
    ],
  },
  {
    npc: "아무 일도 아니야.",
    analysis: ["상처 감지", "말하지 못한 감정 존재", "신뢰도 하락 위험"],
    choices: [
      { text: "기다려준다", type: "empathy" },
      { text: "추궁한다", type: "pressure" },
      { text: "화제를 바꾼다", type: "avoid" },
    ],
  },
  {
    npc: "네 말이 맞는 것 같아.",
    analysis: ["동의 표현", "자기 의견 억제", "갈등 회피 가능성"],
    choices: [
      { text: "진짜 생각을 묻는다", type: "empathy" },
      { text: "그럼 그대로 진행한다", type: "avoid" },
      { text: "왜 이제 인정하냐고 한다", type: "pressure" },
    ],
  },
  {
    npc: "나중에 얘기하자.",
    analysis: [
      "NPC 감정 분석 중단",
      "플레이어 반응 패턴 우선 분석",
      "감정 처리 방식 기록 완료",
    ],
    choices: [
      { text: "기다리겠다고 말한다", type: "empathy" },
      { text: "지금 말하라고 한다", type: "pressure" },
      { text: "알겠다고 하고 떠난다", type: "avoid" },
    ],
  },
  {
    npc: "됐어.",
    analysis: ["포기 감정 감지", "실망 가능성 높음", "대화 지속 의지 감소"],
    choices: [
      { text: "이유를 묻는다", type: "empathy" },
      { text: "알겠다고 한다", type: "avoid" },
      { text: "왜 그러냐고 따진다", type: "pressure" },
    ],
  },
  {
    npc: "신경 안 써.",
    analysis: ["방어 기제 감지", "관심 표현 회피", "감정 숨김 가능성"],
    choices: [
      { text: "정말 괜찮은지 묻는다", type: "empathy" },
      { text: "넘어간다", type: "avoid" },
      { text: "거짓말 같다고 말한다", type: "pressure" },
    ],
  },
  {
    npc: "그냥 피곤해.",
    analysis: ["감정 회피 가능성", "스트레스 누적", "추가 대화 기피"],
    choices: [
      { text: "쉬라고 말한다", type: "empathy" },
      { text: "대화를 끝낸다", type: "avoid" },
      { text: "무슨 일인지 묻는다", type: "pressure" },
    ],
  },
  {
    npc: "몰라.",
    analysis: ["의사소통 거부", "혼란 상태 감지", "감정 정리 미완료"],
    choices: [
      { text: "기다려준다", type: "empathy" },
      { text: "화제를 바꾼다", type: "avoid" },
      { text: "답을 요구한다", type: "pressure" },
    ],
  },
  {
    npc: "네가 하고 싶은 대로 해.",
    analysis: ["무관심 표현", "실망 감정 가능성", "책임 회피 신호"],
    choices: [
      { text: "의견을 다시 묻는다", type: "empathy" },
      { text: "그대로 진행한다", type: "avoid" },
      { text: "왜 그런 태도냐고 묻는다", type: "pressure" },
    ],
  },
];

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function getResult(scores) {
  if (scores.empathy >= 4 && scores.pressure >= 1) {
    return {
      title: "감정 탐정",
      warning: "INTENT TRACKING",
      desc: [
        "당신은 상대의 말보다 숨겨진 의도를 먼저 분석하려는 사람입니다.",
        "감정을 잘 읽지만, 때로는 지나치게 의미를 찾으려 할 수 있습니다.",
        "EMO:TION은 당신을 고감도 감정 추적자로 분류했습니다.",
      ],
    };
  }

  if (scores.empathy >= 4) {
    return {
      title: "감정 과부하형",
      warning: "EMPATHY OVERLOAD",
      desc: [
        "당신은 타인의 감정을 지나치게 많이 받아들이는 사람입니다.",
        "상대의 감정을 이해하려 하지만, 자신의 감정은 뒤로 밀어둡니다.",
        "EMO:TION은 당신을 감정 과부하 위험군으로 분류했습니다.",
      ],
    };
  }

  if (scores.avoid >= 4) {
    return {
      title: "감정 차단형",
      warning: "EMOTION BLOCKED",
      desc: [
        "당신은 갈등을 줄이기 위해 감정을 차단하는 경향이 있습니다.",
        "문제를 피하면 당장은 편하지만, 감정은 사라지지 않습니다.",
        "EMO:TION은 당신의 회피 패턴을 기록했습니다.",
      ],
    };
  }

  if (scores.pressure >= 3) {
    return {
      title: "감정 통제형",
      warning: "CONTROL PATTERN DETECTED",
      desc: [
        "당신은 감정을 기다리기보다 확인하고 통제하려는 사람입니다.",
        "빠른 해결을 원하지만, 상대에게는 압박으로 느껴질 수 있습니다.",
        "EMO:TION은 당신의 통제 성향을 감지했습니다.",
      ],
    };
  }

  if (scores.light >= 2) {
    return {
      title: "진심 은폐형",
      warning: "TRUTH MASKING",
      desc: [
        "당신은 무거운 감정을 농담으로 바꾸려는 경향이 있습니다.",
        "분위기는 부드러워지지만, 진짜 감정은 남아 있을 수 있습니다.",
        "EMO:TION은 당신의 방어적 유머 패턴을 분석했습니다.",
      ],
    };
  }

  return {
    title: "균형형 번역자",
    warning: "BALANCED RESPONSE",
    desc: [
      "당신은 상황에 따라 감정을 읽고 반응하려는 사람입니다.",
      "공감과 거리두기 사이에서 균형을 찾으려 합니다.",
      "EMO:TION은 당신을 균형형 사용자로 분류했습니다.",
    ],
  };
}

function App() {
  const resultCardRef = useRef(null);

  const [isStarted, setIsStarted] = useState(false);
  const [scenarios, setScenarios] = useState([]);
  const [step, setStep] = useState(0);
  const [shuffledChoices, setShuffledChoices] = useState([]);

  const [scores, setScores] = useState({
    empathy: 0,
    avoid: 0,
    pressure: 0,
    light: 0,
  });

  const [isFinished, setIsFinished] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [displayedText, setDisplayedText] = useState("");
  const [isGlitching, setIsGlitching] = useState(false);
  const [systemMessage, setSystemMessage] = useState("");

  const current = scenarios[step];

  const playSound = (src) => {
    const audio = new Audio(src);
    audio.volume = 0.45;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  const startGame = () => {
    playSound("/sounds/click.mp3");

    const selectedScenarios = shuffleArray(allScenarios).slice(0, 5);

    setScenarios(selectedScenarios);
    setStep(0);
    setScores({
      empathy: 0,
      avoid: 0,
      pressure: 0,
      light: 0,
    });
    setIsFinished(false);
    setIsStarted(true);
  };

  useEffect(() => {
    if (!isStarted || isFinished || !current) return;

    setDisplayedText("");
    setIsAnalyzing(true);
    setShuffledChoices(shuffleArray(current.choices));

    const analysisText = current.analysis.join("\n");

    const loadingTimer = setTimeout(() => {
      setIsAnalyzing(false);

      let index = 0;

      const typingInterval = setInterval(() => {
        setDisplayedText(analysisText.slice(0, index));
        index++;

        if (index > analysisText.length) {
          clearInterval(typingInterval);
        }
      }, 25);
    }, 1500);

    return () => clearTimeout(loadingTimer);
  }, [step, isStarted, isFinished, current]);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.72) {
        setIsGlitching(true);

        setTimeout(() => {
          setIsGlitching(false);
        }, 120);
      }
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, []);

  useEffect(() => {
    if (step === 0) setSystemMessage("");
    if (step === 2) setSystemMessage("USER EMOTIONAL PATTERN DETECTED");
    if (step === 4) setSystemMessage("SYSTEM ERROR : USER ANALYSIS MODE ENABLED");
  }, [step]);

  useEffect(() => {
    if (isFinished) {
      playSound("/sounds/result.mp3");
    }
  }, [isFinished]);

  const handleChoice = (type) => {
    playSound("/sounds/click.mp3");

    const nextScores = {
      ...scores,
      [type]: scores[type] + 1,
    };

    setScores(nextScores);

    if (step < scenarios.length - 1) {
      setStep(step + 1);
    } else {
      setIsFinished(true);
    }
  };

  const copyResult = (result) => {
    playSound("/sounds/click.mp3");

    const text = `
[EMO:TION 분석 결과]

유형: ${result.title}
경고: ${result.warning}

공감 점수: ${scores.empathy}
회피 점수: ${scores.avoid}
압박 점수: ${scores.pressure}
가벼움 점수: ${scores.light}
`;

    navigator.clipboard.writeText(text);
    alert("분석 결과가 복사되었습니다.");
  };

  const saveResultImage = async () => {
    playSound("/sounds/click.mp3");

    if (!resultCardRef.current) return;

    const canvas = await html2canvas(resultCardRef.current, {
      backgroundColor: "#020617",
      scale: 2,
    });

    const link = document.createElement("a");
    link.download = "emotion-result.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const getPercent = (value) => {
    return Math.min(value * 20, 100);
  };

  if (!isStarted) {
    return (
      <div style={styles.startPage}>
        <div style={styles.startCard}>
          <p style={styles.systemText}>EMO:TION SYSTEM</p>
          <h1 style={styles.startLogo}>EMO:TION</h1>

          <p style={styles.startDesc}>
            감정을 분석하는 시대.
            <br />
            당신은 정말 타인을 이해하고 있습니까?
          </p>

          <button style={styles.startButton} onClick={startGame}>
            분석 시작
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const result = getResult(scores);

    return (
      <div style={styles.pageDark}>
        <div ref={resultCardRef} style={styles.resultCard}>
          <p style={styles.systemText}>EMO:TION SYSTEM REPORT</p>
          <h1 style={styles.resultTitle}>PLAYER ANALYSIS COMPLETE</h1>
          <p style={styles.subText}>AI가 당신의 선택 패턴을 분석했습니다.</p>

          <div style={styles.warningBox}>WARNING : {result.warning}</div>

          <h2 style={styles.personalityTitle}>{result.title}</h2>
          <p style={styles.shareText}>#EMOTION_ANALYSIS_RESULT</p>

          {result.desc.map((text, index) => (
            <p key={index} style={styles.resultDesc}>
              - {text}
            </p>
          ))}

          <div style={styles.scoreBox}>
            <h3 style={styles.scoreTitle}>EMOTIONAL PROFILE</h3>

            <ProfileBar label="EMPATHY" value={scores.empathy} getPercent={getPercent} />
            <ProfileBar label="AVOID" value={scores.avoid} getPercent={getPercent} />
            <ProfileBar label="PRESSURE" value={scores.pressure} getPercent={getPercent} />
            <ProfileBar label="HUMOR" value={scores.light} getPercent={getPercent} />
          </div>

          <div style={styles.aiCommentBox}>
            <p style={styles.aiCommentTitle}>AI FINAL COMMENT</p>
            <p>
              “당신은 NPC의 감정을 분석한다고 생각했습니다. 하지만 EMO:TION은
              처음부터 당신의 반응을 기록하고 있었습니다.”
            </p>
            <p>
              “당신이 고른 선택지는 위로가 아니라, 당신의 감정 처리 방식이었습니다.”
            </p>
          </div>

          <button style={styles.subButton} onClick={() => copyResult(result)}>
            결과 복사하기
          </button>

          <button style={styles.subButton} onClick={saveResultImage}>
            결과 이미지 저장
          </button>

          <button style={styles.mainButton} onClick={() => window.location.reload()}>
            다시 분석하기
          </button>
        </div>
      </div>
    );
  }

  if (!current) {
    return null;
  }

  return (
    <div
      style={{
        ...styles.page,
        ...(isGlitching && styles.glitchPage),
      }}
    >
      <div style={styles.card}>
        <p style={styles.systemText}>EMO:TION SYSTEM v0.1</p>
        <h1 style={styles.logo}>EMO:TION</h1>
        <p style={styles.subText}>AI 감정 번역 시스템</p>

        <hr style={styles.line} />

        {systemMessage && <div style={styles.systemWarning}>{systemMessage}</div>}

        <div style={styles.npcBox}>
          <h2>NPC MESSAGE</h2>
          <p style={styles.npcText}>"{current.npc}"</p>
        </div>

        <div style={styles.analysisBox}>
          <h2 style={styles.analysisTitle}>AI 감정 분석</h2>

          {isAnalyzing ? (
            <div>
              <p style={styles.loading}>분석 중...</p>
              <p style={styles.scanText}>emotion scan initializing...</p>
              <p style={styles.scanText}>voice pattern detecting...</p>
              <p style={styles.scanText}>hidden emotion extracting...</p>
            </div>
          ) : (
            <pre style={styles.typingText}>{displayedText}</pre>
          )}
        </div>

        {!isAnalyzing && shuffledChoices.length > 0 && (
          <div style={styles.choiceArea}>
            {shuffledChoices.map((choice, index) => (
              <button
                key={index}
                style={styles.mainButton}
                onClick={() => handleChoice(choice.type)}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#00ffd5";
                  e.target.style.color = "#020617";
                  e.target.style.boxShadow = "0 0 20px rgba(0,255,213,0.8)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "rgba(0,255,213,0.12)";
                  e.target.style.color = "#00ffd5";
                  e.target.style.boxShadow = "0 0 10px rgba(0,255,213,0.2)";
                }}
              >
                {choice.text}
              </button>
            ))}
          </div>
        )}

        <p style={styles.progress}>
          진행도 : {step + 1} / {scenarios.length}
        </p>
      </div>
    </div>
  );
}

function ProfileBar({ label, value, getPercent }) {
  return (
    <div style={styles.barArea}>
      <p>
        {label} {getPercent(value)}%
      </p>
      <div style={styles.barBg}>
        <div style={{ ...styles.barFill, width: `${getPercent(value)}%` }} />
      </div>
    </div>
  );
}

const styles = {
  startPage: {
    background:
      "radial-gradient(circle at top, #164e63 0%, #020617 45%, #000000 100%)",
    color: "white",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "sans-serif",
  },

  startCard: {
    width: "620px",
    padding: "50px",
    borderRadius: "24px",
    backgroundColor: "rgba(15,23,42,0.92)",
    border: "1px solid rgba(0,255,213,0.35)",
    boxShadow: "0 0 40px rgba(0,255,213,0.18)",
    textAlign: "center",
  },

  startLogo: {
    fontSize: "64px",
    color: "#00ffd5",
    marginBottom: "20px",
  },

  startDesc: {
    color: "#cbd5e1",
    lineHeight: "1.8",
    fontSize: "18px",
  },

  startButton: {
    marginTop: "40px",
    padding: "16px 28px",
    borderRadius: "14px",
    border: "1px solid #00ffd5",
    backgroundColor: "rgba(0,255,213,0.1)",
    color: "#00ffd5",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "18px",
  },

  page: {
    background:
      "radial-gradient(circle at top, #164e63 0%, #020617 45%, #000000 100%)",
    color: "white",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "sans-serif",
  },

  glitchPage: {
    filter: "contrast(1.4) hue-rotate(20deg)",
    transform: "translateX(2px)",
  },

  pageDark: {
    background:
      "radial-gradient(circle at top, #7f1d1d 0%, #020617 45%, #000000 100%)",
    color: "white",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "sans-serif",
  },

  card: {
    width: "650px",
    backgroundColor: "rgba(15, 23, 42, 0.92)",
    padding: "32px",
    borderRadius: "22px",
    boxShadow: "0 0 35px rgba(0,255,200,0.25)",
    border: "1px solid rgba(0,255,200,0.35)",
  },

  resultCard: {
    width: "680px",
    backgroundColor: "rgba(15, 23, 42, 0.94)",
    padding: "36px",
    borderRadius: "22px",
    boxShadow: "0 0 40px rgba(255,80,80,0.35)",
    border: "1px solid rgba(255,80,80,0.45)",
  },

  systemText: {
    color: "#67e8f9",
    fontSize: "13px",
    letterSpacing: "2px",
  },

  logo: {
    color: "#00ffd5",
    fontSize: "46px",
    margin: "8px 0",
  },

  subText: {
    color: "#94a3b8",
  },

  line: {
    margin: "22px 0",
    borderColor: "#334155",
  },

  systemWarning: {
    marginBottom: "18px",
    padding: "12px",
    borderRadius: "10px",
    backgroundColor: "rgba(255,0,0,0.15)",
    border: "1px solid rgba(255,0,0,0.4)",
    color: "#ff8080",
    fontWeight: "bold",
    letterSpacing: "1px",
  },

  npcBox: {
    marginBottom: "20px",
  },

  npcText: {
    fontSize: "26px",
    lineHeight: "1.5",
  },

  analysisBox: {
    marginTop: "20px",
    backgroundColor: "#1e293b",
    padding: "18px",
    borderRadius: "14px",
    border: "1px solid #334155",
  },

  analysisTitle: {
    color: "#00ffd5",
  },

  loading: {
    color: "#facc15",
    fontSize: "22px",
  },

  scanText: {
    color: "#94a3b8",
    fontSize: "14px",
  },

  typingText: {
    color: "#00ffd5",
    whiteSpace: "pre-wrap",
    lineHeight: "1.8",
    fontSize: "16px",
    minHeight: "90px",
    fontFamily: "Consolas, monospace",
  },

  choiceArea: {
    display: "flex",
    gap: "10px",
    marginTop: "22px",
    flexWrap: "wrap",
  },

  mainButton: {
    padding: "13px 18px",
    borderRadius: "12px",
    border: "1px solid #00ffd5",
    cursor: "pointer",
    backgroundColor: "rgba(0,255,213,0.12)",
    color: "#00ffd5",
    fontWeight: "bold",
    marginTop: "20px",
    transition: "0.25s",
    boxShadow: "0 0 10px rgba(0,255,213,0.2)",
  },

  subButton: {
    padding: "13px 18px",
    borderRadius: "12px",
    border: "1px solid #67e8f9",
    cursor: "pointer",
    backgroundColor: "transparent",
    color: "#67e8f9",
    fontWeight: "bold",
    marginTop: "20px",
    marginRight: "10px",
  },

  progress: {
    marginTop: "20px",
    color: "#94a3b8",
  },

  resultTitle: {
    color: "#f87171",
    fontSize: "34px",
  },

  warningBox: {
    marginTop: "22px",
    backgroundColor: "rgba(127, 29, 29, 0.5)",
    padding: "14px",
    borderRadius: "12px",
    color: "#fecaca",
    border: "1px solid #ef4444",
  },

  personalityTitle: {
    fontSize: "36px",
    marginTop: "28px",
    color: "#facc15",
  },

  shareText: {
    color: "#67e8f9",
    fontSize: "14px",
    letterSpacing: "2px",
    marginTop: "-10px",
    marginBottom: "24px",
  },

  resultDesc: {
    fontSize: "18px",
    lineHeight: "1.7",
  },

  scoreBox: {
    marginTop: "25px",
    backgroundColor: "#1e293b",
    padding: "18px",
    borderRadius: "12px",
  },

  scoreTitle: {
    color: "#00ffd5",
    marginBottom: "20px",
  },

  barArea: {
    marginBottom: "14px",
  },

  barBg: {
    width: "100%",
    height: "16px",
    backgroundColor: "#334155",
    borderRadius: "999px",
    overflow: "hidden",
  },

  barFill: {
    height: "100%",
    backgroundColor: "#00ffd5",
    boxShadow: "0 0 12px rgba(0,255,213,0.7)",
  },

  aiCommentBox: {
    marginTop: "22px",
    backgroundColor: "rgba(0, 255, 213, 0.08)",
    padding: "18px",
    borderRadius: "14px",
    border: "1px solid rgba(0,255,213,0.35)",
    color: "#ccfbf1",
  },

  aiCommentTitle: {
    color: "#00ffd5",
    fontSize: "13px",
    letterSpacing: "2px",
    fontWeight: "bold",
  },
};

export default App;