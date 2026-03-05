import { useState, useEffect, useRef } from "react";

const LEVELS = [
  {
    id: 1,
    goal: "Make the character JUMP! 🐾",
    hint: "Which code makes the character move upward?",
    correct: "jump",
    options: [
      { label: "A", code: `character.setColor("green")`, action: "color", value: "#4ade80" },
      { label: "B", code: `character.jump()`, action: "jump" },
      { label: "C", code: `character.moveLeft(50)`, action: "moveLeft" },
      { label: "D", code: `character.spin()`, action: "spin" },
    ],
  },
  {
    id: 2,
    goal: "Make the character turn RED! 🔴",
    hint: "Which code changes the character's color?",
    correct: "color",
    correctValue: "#ef4444",
    options: [
      { label: "A", code: `character.jump()`, action: "jump" },
      { label: "B", code: `character.moveRight(60)`, action: "moveRight" },
      { label: "C", code: `character.setColor("red")`, action: "color", value: "#ef4444" },
      { label: "D", code: `character.spin()`, action: "spin" },
    ],
  },
  {
    id: 3,
    goal: "Make the character MOVE RIGHT! ➡️",
    hint: "Which code moves the character to the right?",
    correct: "moveRight",
    options: [
      { label: "A", code: `character.setColor("purple")`, action: "color", value: "#a855f7" },
      { label: "B", code: `character.jump()`, action: "jump" },
      { label: "C", code: `character.moveLeft(50)`, action: "moveLeft" },
      { label: "D", code: `character.moveRight(60)`, action: "moveRight" },
    ],
  },
  {
    id: 4,
    goal: "Make the character SPIN! 🔄",
    hint: "Which code makes the character rotate?",
    correct: "spin",
    options: [
      { label: "A", code: `character.spin()`, action: "spin" },
      { label: "B", code: `character.setColor("blue")`, action: "color", value: "#3b82f6" },
      { label: "C", code: `character.jump()`, action: "jump" },
      { label: "D", code: `character.moveRight(60)`, action: "moveRight" },
    ],
  },
  {
    id: 5,
    goal: "Make the character MOVE LEFT! ⬅️",
    hint: "Which code moves the character to the left?",
    correct: "moveLeft",
    options: [
      { label: "A", code: `character.jump()`, action: "jump" },
      { label: "B", code: `character.moveLeft(50)`, action: "moveLeft" },
      { label: "C", code: `character.spin()`, action: "spin" },
      { label: "D", code: `character.setColor("orange")`, action: "color", value: "#f97316" },
    ],
  },
];

const SKIN_COLOR = "#c8a97e";
const DEFAULT_SHIRT = "#2563eb";
const DEFAULT_PANTS = "#1e3a5f";

function MinecraftCharacter({ color, jumping, spinning, posX }) {
  const shirtColor = color !== SKIN_COLOR ? color : DEFAULT_SHIRT;
  const pantsColor = color !== SKIN_COLOR ? `${color}cc` : DEFAULT_PANTS;

  return (
    <g transform={`translate(${posX}, 0)`}>
      {/* Shadow */}
      <ellipse cx="50" cy="198" rx="22" ry="5" fill="rgba(0,0,0,0.2)" />
      {/* Legs */}
      <rect x="34" y="148" width="14" height="40" fill={pantsColor} rx="2"/>
      <rect x="52" y="148" width="14" height="40" fill={pantsColor} rx="2"/>
      {/* Boots */}
      <rect x="33" y="183" width="16" height="10" fill="#1a1a1a" rx="2"/>
      <rect x="51" y="183" width="16" height="10" fill="#1a1a1a" rx="2"/>
      {/* Body */}
      <rect x="28" y="90" width="44" height="62" fill={shirtColor} rx="3"/>
      {/* Shirt details */}
      <rect x="28" y="90" width="44" height="8" fill={`${shirtColor}aa`} rx="3"/>
      <line x1="50" y1="90" x2="50" y2="152" stroke="rgba(0,0,0,0.15)" strokeWidth="2"/>
      {/* Arms */}
      <rect x="10" y="92" width="16" height="44" fill={shirtColor} rx="2"/>
      <rect x="74" y="92" width="16" height="44" fill={shirtColor} rx="2"/>
      {/* Hands */}
      <rect x="10" y="132" width="16" height="10" fill={SKIN_COLOR} rx="2"/>
      <rect x="74" y="132" width="16" height="10" fill={SKIN_COLOR} rx="2"/>
      {/* Neck */}
      <rect x="43" y="76" width="14" height="16" fill={SKIN_COLOR}/>
      {/* Head */}
      <rect x="22" y="28" width="56" height="52" fill={SKIN_COLOR} rx="4"/>
      {/* Hair */}
      <rect x="22" y="28" width="56" height="18" fill="#3d1f00" rx="4"/>
      <rect x="22" y="36" width="8" height="14" fill="#3d1f00"/>
      <rect x="70" y="36" width="8" height="14" fill="#3d1f00"/>
      {/* Eyes */}
      <rect x="33" y="52" width="14" height="14" fill="white" rx="1"/>
      <rect x="53" y="52" width="14" height="14" fill="white" rx="1"/>
      <rect x="37" y="55" width="8" height="8" fill="#1a1a2e" rx="1"/>
      <rect x="57" y="55" width="8" height="8" fill="#1a1a2e" rx="1"/>
      <rect x="39" y="57" width="3" height="3" fill="white"/>
      <rect x="59" y="57" width="3" height="3" fill="white"/>
      {/* Mouth */}
      <rect x="38" y="70" width="4" height="3" fill="#8B4513"/>
      <rect x="44" y="72" width="12" height="3" fill="#8B4513"/>
      <rect x="58" y="70" width="4" height="3" fill="#8B4513"/>
    </g>
  );
}

export default function App() {
  const [level, setLevel] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [charState, setCharState] = useState({
    color: DEFAULT_SHIRT,
    posX: 0,
    jumping: false,
    spinning: false,
    spinAngle: 0,
  });
  const [jumpY, setJumpY] = useState(0);
  const [spinAngle, setSpinAngle] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const animRef = useRef(null);
  const spinRef = useRef(null);

  const currentLevel = LEVELS[level];

  const triggerJump = () => {
    let t = 0;
    const animate = () => {
      t += 0.12;
      const y = -Math.sin(t) * 70;
      setJumpY(y < 0 ? y : 0);
      if (t < Math.PI) animRef.current = requestAnimationFrame(animate);
      else setJumpY(0);
    };
    cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(animate);
  };

  const triggerSpin = () => {
    let angle = 0;
    const animate = () => {
      angle += 15;
      setSpinAngle(angle);
      if (angle < 720) spinRef.current = requestAnimationFrame(animate);
      else setSpinAngle(0);
    };
    cancelAnimationFrame(spinRef.current);
    spinRef.current = requestAnimationFrame(animate);
  };

  const handleSelect = (option) => {
    if (selected) return;
    setSelected(option.label);

    const isCorrect = option.action === currentLevel.correct &&
      (!currentLevel.correctValue || option.value === currentLevel.correctValue);

    // Always animate
    if (option.action === "jump") triggerJump();
    if (option.action === "spin") triggerSpin();
    if (option.action === "color") setCharState(s => ({ ...s, color: option.value }));
    if (option.action === "moveRight") setCharState(s => ({ ...s, posX: s.posX + 60 }));
    if (option.action === "moveLeft") setCharState(s => ({ ...s, posX: s.posX - 60 }));

    setFeedback(isCorrect ? "correct" : "wrong");
    if (isCorrect) setScore(s => s + 1);
  };

  const nextLevel = () => {
    if (level + 1 >= LEVELS.length) {
      setGameOver(true);
    } else {
      setLevel(l => l + 1);
      setSelected(null);
      setFeedback(null);
      setCharState({ color: DEFAULT_SHIRT, posX: 0, jumping: false, spinning: false });
      setJumpY(0);
      setSpinAngle(0);
    }
  };

  const restart = () => {
    setLevel(0);
    setSelected(null);
    setFeedback(null);
    setScore(0);
    setGameOver(false);
    setCharState({ color: DEFAULT_SHIRT, posX: 0, jumping: false, spinning: false });
    setJumpY(0);
    setSpinAngle(0);
  };

  const groundY = 200;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "16px", fontFamily: "'Courier New', monospace" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "16px" }}>
        <h1 style={{ color: "#60a5fa", fontSize: "28px", fontWeight: "900", margin: 0, textShadow: "0 0 20px #3b82f6" }}>⛏️ CodeCraft</h1>
        <p style={{ color: "#94a3b8", margin: "4px 0 0", fontSize: "13px" }}>Learn to code with Minecraft!</p>
      </div>

      {/* Score */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
        {LEVELS.map((_, i) => (
          <div key={i} style={{ width: "28px", height: "28px", borderRadius: "6px", background: i < score ? "#22c55e" : i === level && !gameOver ? "#3b82f6" : "#1e293b", border: `2px solid ${i < score ? "#16a34a" : i === level && !gameOver ? "#2563eb" : "#334155"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
            {i < score ? "✓" : i + 1}
          </div>
        ))}
      </div>

      {!gameOver ? (
        <>
          {/* Goal Banner */}
          <div style={{ background: "linear-gradient(90deg, #1d4ed8, #7c3aed)", borderRadius: "12px", padding: "12px 24px", marginBottom: "12px", textAlign: "center", boxShadow: "0 4px 20px rgba(99,102,241,0.4)" }}>
            <div style={{ color: "#bfdbfe", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase" }}>Your Goal</div>
            <div style={{ color: "white", fontSize: "20px", fontWeight: "bold", marginTop: "2px" }}>{currentLevel.goal}</div>
          </div>

          {/* Game World */}
          <div style={{ width: "100%", maxWidth: "500px", background: "linear-gradient(180deg, #0ea5e9 0%, #38bdf8 60%, #7dd3fc 100%)", borderRadius: "16px", overflow: "hidden", border: "3px solid #0284c7", boxShadow: "0 8px 32px rgba(0,0,0,0.5)", marginBottom: "16px", position: "relative" }}>
            {/* Clouds */}
            <div style={{ position: "absolute", top: "12px", left: "40px", opacity: 0.8 }}>
              <div style={{ width: "60px", height: "20px", background: "white", borderRadius: "10px" }}/>
              <div style={{ width: "40px", height: "16px", background: "white", borderRadius: "10px", marginTop: "-10px", marginLeft: "10px" }}/>
            </div>
            <div style={{ position: "absolute", top: "20px", right: "60px", opacity: 0.7 }}>
              <div style={{ width: "50px", height: "16px", background: "white", borderRadius: "10px" }}/>
            </div>
            {/* Sun */}
            <div style={{ position: "absolute", top: "10px", right: "16px", width: "32px", height: "32px", background: "#fbbf24", borderRadius: "50%", boxShadow: "0 0 16px #fbbf24" }}/>

            {/* SVG World */}
            <svg viewBox="0 0 400 230" style={{ width: "100%", display: "block" }}>
              {/* Ground */}
              <rect x="0" y="200" width="400" height="30" fill="#5d7c3a"/>
              <rect x="0" y="208" width="400" height="22" fill="#8B5E3C"/>
              {/* Grass blocks */}
              {[0,50,100,150,200,250,300,350].map(x => (
                <g key={x}>
                  <rect x={x} y="200" width="50" height="8" fill="#6aad3d" stroke="#4a8c28" strokeWidth="0.5"/>
                </g>
              ))}
              {/* Trees */}
              <rect x="340" y="165" width="8" height="36" fill="#8B5E3C"/>
              <rect x="326" y="145" width="36" height="28" fill="#2d6a1f" rx="3"/>
              <rect x="20" y="170" width="8" height="30" fill="#8B5E3C"/>
              <rect x="8" y="152" width="32" height="24" fill="#2d6a1f" rx="3"/>

              {/* Character */}
              <g transform={`translate(160, ${groundY + jumpY - 200}) rotate(${spinAngle}, ${50 + charState.posX}, 100)`}>
                <MinecraftCharacter
                  color={charState.color}
                  posX={charState.posX}
                />
              </g>
            </svg>
          </div>

          {/* Code Options */}
          <div style={{ width: "100%", maxWidth: "500px" }}>
            <div style={{ color: "#64748b", fontSize: "11px", textAlign: "center", marginBottom: "8px", letterSpacing: "1px" }}>SELECT THE CORRECT CODE:</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {currentLevel.options.map(opt => {
                const isSelected = selected === opt.label;
                const isCorrectOpt = opt.action === currentLevel.correct && (!currentLevel.correctValue || opt.value === currentLevel.correctValue);
                let bg = "#1e293b";
                let border = "#334155";
                let glow = "none";
                if (isSelected && feedback === "correct") { bg = "#14532d"; border = "#22c55e"; glow = "0 0 16px rgba(34,197,94,0.5)"; }
                else if (isSelected && feedback === "wrong") { bg = "#450a0a"; border = "#ef4444"; glow = "0 0 16px rgba(239,68,68,0.4)"; }
                else if (feedback && isCorrectOpt) { bg = "#14532d"; border = "#22c55e"; }
                else if (isSelected) { bg = "#1d3461"; border = "#3b82f6"; }

                return (
                  <button
                    key={opt.label}
                    onClick={() => handleSelect(opt)}
                    style={{ background: bg, border: `2px solid ${border}`, borderRadius: "10px", padding: "12px", cursor: selected ? "default" : "pointer", transition: "all 0.2s", boxShadow: glow, textAlign: "left" }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                      <span style={{ background: border, color: "white", borderRadius: "4px", width: "22px", height: "22px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "bold", flexShrink: 0 }}>{opt.label}</span>
                      <span style={{ color: "#94a3b8", fontSize: "10px" }}>Option {opt.label}</span>
                    </div>
                    <code style={{ color: "#a5f3fc", fontSize: "12px", lineHeight: "1.4", wordBreak: "break-word" }}>{opt.code}</code>
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {feedback && (
              <div style={{ marginTop: "12px", padding: "14px", borderRadius: "10px", background: feedback === "correct" ? "linear-gradient(90deg,#14532d,#166534)" : "linear-gradient(90deg,#450a0a,#7f1d1d)", border: `2px solid ${feedback === "correct" ? "#22c55e" : "#ef4444"}`, textAlign: "center" }}>
                <div style={{ fontSize: "22px" }}>{feedback === "correct" ? "🎉" : "❌"}</div>
                <div style={{ color: "white", fontWeight: "bold", fontSize: "15px" }}>
                  {feedback === "correct" ? "Correct! Great job!" : "Not quite — check the correct answer above!"}
                </div>
                <div style={{ color: "#94a3b8", fontSize: "12px", marginTop: "4px" }}>
                  {feedback === "correct" ? `character.${currentLevel.correct}() calls the right method!` : `The highlighted option was the right one.`}
                </div>
                <button onClick={nextLevel} style={{ marginTop: "10px", background: "#2563eb", color: "white", border: "none", borderRadius: "8px", padding: "8px 24px", cursor: "pointer", fontWeight: "bold", fontSize: "14px", fontFamily: "inherit" }}>
                  {level + 1 >= LEVELS.length ? "See Results 🏆" : "Next Level →"}
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center", background: "#1e293b", borderRadius: "20px", padding: "40px", border: "2px solid #3b82f6", maxWidth: "400px", width: "100%" }}>
          <div style={{ fontSize: "60px", marginBottom: "12px" }}>🏆</div>
          <h2 style={{ color: "#fbbf24", fontSize: "28px", margin: "0 0 8px" }}>Game Complete!</h2>
          <p style={{ color: "#94a3b8", margin: "0 0 16px" }}>You scored</p>
          <div style={{ fontSize: "64px", fontWeight: "900", color: score === LEVELS.length ? "#22c55e" : "#3b82f6" }}>{score}/{LEVELS.length}</div>
          <p style={{ color: "#94a3b8", fontSize: "14px", margin: "8px 0 24px" }}>
            {score === LEVELS.length ? "Perfect score! You're a coding star! ⭐" : score >= 3 ? "Great work! Keep practicing! 💪" : "Good try! Play again to improve! 🎮"}
          </p>
          <button onClick={restart} style={{ background: "linear-gradient(90deg,#2563eb,#7c3aed)", color: "white", border: "none", borderRadius: "10px", padding: "12px 32px", cursor: "pointer", fontWeight: "bold", fontSize: "16px", fontFamily: "inherit", boxShadow: "0 4px 16px rgba(99,102,241,0.4)" }}>
            Play Again 🔄
          </button>
        </div>
      )}
    </div>
  );
}