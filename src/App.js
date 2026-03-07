import { useState, useRef } from "react";

// ─── Minecraft Character ───────────────────────────────────────────────────
const SKIN = "#c8a97e", D_SHIRT = "#2563eb", D_PANTS = "#1e3a5f";
function MinecraftCharacter({ color }) {
  const shirt = color !== D_SHIRT ? color : D_SHIRT;
  const pants = color !== D_PANTS ? color + "cc" : D_PANTS;
  return (
    <g>
      <ellipse cx="50" cy="198" rx="22" ry="5" fill="rgba(0,0,0,0.2)" />
      <rect x="34" y="148" width="14" height="40" fill={pants} rx="2"/>
      <rect x="52" y="148" width="14" height="40" fill={pants} rx="2"/>
      <rect x="33" y="183" width="16" height="10" fill="#1a1a1a" rx="2"/>
      <rect x="51" y="183" width="16" height="10" fill="#1a1a1a" rx="2"/>
      <rect x="28" y="90" width="44" height="62" fill={shirt} rx="3"/>
      <rect x="28" y="90" width="44" height="8" fill={shirt+"aa"} rx="3"/>
      <line x1="50" y1="90" x2="50" y2="152" stroke="rgba(0,0,0,0.15)" strokeWidth="2"/>
      <rect x="10" y="92" width="16" height="44" fill={shirt} rx="2"/>
      <rect x="74" y="92" width="16" height="44" fill={shirt} rx="2"/>
      <rect x="10" y="132" width="16" height="10" fill={SKIN} rx="2"/>
      <rect x="74" y="132" width="16" height="10" fill={SKIN} rx="2"/>
      <rect x="43" y="76" width="14" height="16" fill={SKIN}/>
      <rect x="22" y="28" width="56" height="52" fill={SKIN} rx="4"/>
      <rect x="22" y="28" width="56" height="18" fill="#3d1f00" rx="4"/>
      <rect x="22" y="36" width="8" height="14" fill="#3d1f00"/>
      <rect x="70" y="36" width="8" height="14" fill="#3d1f00"/>
      <rect x="33" y="52" width="14" height="14" fill="white" rx="1"/>
      <rect x="53" y="52" width="14" height="14" fill="white" rx="1"/>
      <rect x="37" y="55" width="8" height="8" fill="#1a1a2e" rx="1"/>
      <rect x="57" y="55" width="8" height="8" fill="#1a1a2e" rx="1"/>
      <rect x="39" y="57" width="3" height="3" fill="white"/>
      <rect x="59" y="57" width="3" height="3" fill="white"/>
      <rect x="38" y="70" width="4" height="3" fill="#8B4513"/>
      <rect x="44" y="72" width="12" height="3" fill="#8B4513"/>
      <rect x="58" y="70" width="4" height="3" fill="#8B4513"/>
    </g>
  );
}

// ─── Game World ────────────────────────────────────────────────────────────
function GameWorld({ jumpY, spinAngle, posX, color }) {
  return (
    <div style={{ width:"100%", maxWidth:"500px", background:"linear-gradient(180deg,#0ea5e9 0%,#38bdf8 60%,#7dd3fc 100%)", borderRadius:"16px", overflow:"hidden", border:"3px solid #0284c7", boxShadow:"0 8px 32px rgba(0,0,0,0.5)", marginBottom:"16px", position:"relative" }}>
      <div style={{ position:"absolute", top:"12px", left:"40px", opacity:0.8 }}>
        <div style={{ width:"60px", height:"20px", background:"white", borderRadius:"10px" }}/>
        <div style={{ width:"40px", height:"16px", background:"white", borderRadius:"10px", marginTop:"-10px", marginLeft:"10px" }}/>
      </div>
      <div style={{ position:"absolute", top:"10px", right:"16px", width:"32px", height:"32px", background:"#fbbf24", borderRadius:"50%", boxShadow:"0 0 16px #fbbf24" }}/>
      <svg viewBox="0 0 400 230" style={{ width:"100%", display:"block" }}>
        <rect x="0" y="200" width="400" height="30" fill="#5d7c3a"/>
        <rect x="0" y="208" width="400" height="22" fill="#8B5E3C"/>
        {[0,50,100,150,200,250,300,350].map(x=>(
          <rect key={x} x={x} y="200" width="50" height="8" fill="#6aad3d" stroke="#4a8c28" strokeWidth="0.5"/>
        ))}
        <rect x="340" y="165" width="8" height="36" fill="#8B5E3C"/>
        <rect x="326" y="145" width="36" height="28" fill="#2d6a1f" rx="3"/>
        <rect x="20" y="170" width="8" height="30" fill="#8B5E3C"/>
        <rect x="8" y="152" width="32" height="24" fill="#2d6a1f" rx="3"/>
        <g transform={`translate(${160 + posX}, ${200 + jumpY - 200}) rotate(${spinAngle}, ${50}, 100)`}>
          <MinecraftCharacter color={color} />
        </g>
      </svg>
    </div>
  );
}

// ─── MCQ Level ─────────────────────────────────────────────────────────────
function MCQLevel({ level, onCorrect, onWrong }) {
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const handle = (opt) => {
    if (selected) return;
    setSelected(opt.label);
    const ok = opt.action === level.correct && (!level.correctValue || opt.value === level.correctValue);
    setFeedback(ok ? "correct" : "wrong");
    ok ? onCorrect(opt) : onWrong(opt);
  };

  return (
    <div style={{ width:"100%", maxWidth:"600px" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
        {level.options.map(opt => {
          const isSel = selected === opt.label;
          const isCorrectOpt = opt.action === level.correct && (!level.correctValue || opt.value === level.correctValue);
          let bg="#1e293b", border="#334155", glow="none";
          if (isSel && feedback==="correct") { bg="#14532d"; border="#22c55e"; glow="0 0 20px rgba(34,197,94,0.6)"; }
          else if (isSel && feedback==="wrong") { bg="#450a0a"; border="#ef4444"; glow="0 0 20px rgba(239,68,68,0.5)"; }
          else if (feedback && isCorrectOpt) { bg="#14532d"; border="#22c55e"; }
          return (
            <button key={opt.label} onClick={()=>handle(opt)} style={{ background:bg, border:`3px solid ${border}`, borderRadius:"16px", padding:"16px 12px", cursor:selected?"default":"pointer", transition:"all 0.2s", boxShadow:glow, textAlign:"center", minHeight:"120px", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"8px" }}>
              <span style={{ fontSize:"20px", lineHeight:1, opacity:0.7 }}>{opt.label}</span>
              <code style={{ color:"#a5f3fc", fontSize:"15px", lineHeight:"1.4", wordBreak:"break-word" }}>{opt.code}</code>
            </button>
          );
        })}
      </div>
      {feedback && (
        <div style={{ marginTop:"14px", padding:"16px", borderRadius:"14px", background:feedback==="correct"?"linear-gradient(90deg,#14532d,#166534)":"linear-gradient(90deg,#450a0a,#7f1d1d)", border:`3px solid ${feedback==="correct"?"#22c55e":"#ef4444"}`, textAlign:"center" }}>
          <div style={{ fontSize:"32px" }}>{feedback==="correct"?"🎉":"❌"}</div>
          <div style={{ color:"white", fontWeight:"bold", fontSize:"18px" }}>{feedback==="correct"?"Correct! Great job!":"Oops! Look for the green one!"}</div>
        </div>
      )}
    </div>
  );
}


// ─── Level Data ────────────────────────────────────────────────────────────
const LEVELS = [
  {
    id:1, type:"mcq", goal:"Make the character JUMP! 🦘", correct:"jump",
    options:[
      {label:"🟢", code:`character.setColor("green")`, action:"color", value:"#4ade80"},
      {label:"⬆️", code:`character.jump()`, action:"jump"},
      {label:"⬅️", code:`character.moveLeft(50)`, action:"moveLeft"},
      {label:"🔄", code:`character.spin()`, action:"spin"},
    ]
  },
  {
    id:2, type:"mcq", goal:"Make the character turn RED! 🔴", correct:"color", correctValue:"#ef4444",
    options:[
      {label:"⬆️", code:`character.jump()`, action:"jump"},
      {label:"➡️", code:`character.moveRight(60)`, action:"moveRight"},
      {label:"🔴", code:`character.setColor("red")`, action:"color", value:"#ef4444"},
      {label:"🔄", code:`character.spin()`, action:"spin"},
    ]
  },
  {
    id:3, type:"mcq", goal:"Make the character MOVE RIGHT! ➡️", correct:"moveRight",
    options:[
      {label:"🟣", code:`character.setColor("purple")`, action:"color", value:"#a855f7"},
      {label:"⬆️", code:`character.jump()`, action:"jump"},
      {label:"⬅️", code:`character.moveLeft(50)`, action:"moveLeft"},
      {label:"➡️", code:`character.moveRight(60)`, action:"moveRight"},
    ]
  },
  {
    id:4, type:"mcq", goal:"Make the character SPIN! 🔄", correct:"spin",
    options:[
      {label:"🔵", code:`character.setColor("blue")`, action:"color", value:"#3b82f6"},
      {label:"⬆️", code:`character.jump()`, action:"jump"},
      {label:"🔄", code:`character.spin()`, action:"spin"},
      {label:"➡️", code:`character.moveRight(60)`, action:"moveRight"},
    ]
  },
  {
    id:5, type:"mcq", goal:"Make the character MOVE LEFT! ⬅️", correct:"moveLeft",
    options:[
      {label:"⬅️", code:`character.moveLeft(50)`, action:"moveLeft"},
      {label:"🟡", code:`character.setColor("yellow")`, action:"color", value:"#facc15"},
      {label:"🔄", code:`character.spin()`, action:"spin"},
      {label:"⬆️", code:`character.jump()`, action:"jump"},
    ]
  },
];

// ─── Main App ──────────────────────────────────────────────────────────────
export default function App() {
  const [lvIdx, setLvIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [charColor, setCharColor] = useState(D_SHIRT);
  const [jumpY, setJumpY] = useState(0);
  const [spinAngle, setSpinAngle] = useState(0);
  const [posX, setPosX] = useState(0);
  const [done, setDone] = useState(false); // current level answered
  const animRef = useRef(null);
  const spinRef = useRef(null);

  const level = LEVELS[lvIdx];

  const doJump = (cb) => {
    let t = 0;
    const go = () => {
      t += 0.12;
      setJumpY(-Math.max(0, Math.sin(t) * 70));
      if (t < Math.PI) animRef.current = requestAnimationFrame(go);
      else { setJumpY(0); cb && cb(); }
    };
    cancelAnimationFrame(animRef.current);
    requestAnimationFrame(go);
  };

  const doSpin = () => {
    let a = 0;
    const go = () => { a += 15; setSpinAngle(a); if (a < 720) spinRef.current = requestAnimationFrame(go); else setSpinAngle(0); };
    cancelAnimationFrame(spinRef.current);
    requestAnimationFrame(go);
  };

  const runAction = (action) => {
    if (!action) return;
    if (action === "jump" || action.type === "jump") doJump();
    if (action === "spin" || action.type === "spin") doSpin();
    if (action === "color") setCharColor(action.value || "#3b82f6");
    if (action.type === "color") setCharColor(action.value);
    if (action === "moveRight" || action.type === "moveRight") setPosX(p => p + (action.value || 60));
    if (action === "moveLeft") setPosX(p => p - 50);
  };

  const onCorrect = (opt) => {
    setScore(s => s + 1);
    setDone(true);
    runAction(opt?.value !== undefined ? { type: opt.action, value: opt.value } : opt?.action);
  };

  const onWrong = (opt) => {
    setDone(true);
    runAction(opt?.action);
  };

  const next = () => {
    if (lvIdx + 1 >= LEVELS.length) { setGameOver(true); return; }
    setLvIdx(l => l + 1);
    setDone(false);
    setCharColor(D_SHIRT);
    setPosX(0);
    setJumpY(0);
    setSpinAngle(0);
  };

  const restart = () => {
    setLvIdx(0); setScore(0); setGameOver(false); setDone(false);
    setCharColor(D_SHIRT); setPosX(0); setJumpY(0); setSpinAngle(0);
  };

  return (
    <div style={{ minHeight:"100vh", background:"white", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"16px", fontFamily:"'Courier New', monospace" }}>
      {/* Progress dots */}
      <div style={{ display:"flex", gap:"6px", marginBottom:"12px" }}>
        {LEVELS.map((_,i) => (
          <div key={i} style={{ width:"26px", height:"26px", borderRadius:"6px", background:i<score?"#22c55e":i===lvIdx&&!gameOver?"#3b82f6":"#1e293b", border:`2px solid ${i<score?"#16a34a":i===lvIdx&&!gameOver?"#2563eb":"#334155"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"12px", color:"white" }}>
            {i < score ? "✓" : i+1}
          </div>
        ))}
      </div>

      {!gameOver ? (
        <>
          {/* Goal */}
          <div style={{ width:"100%", maxWidth:"500px", background:"linear-gradient(90deg,#1d4ed8,#7c3aed)", borderRadius:"12px", padding:"14px 24px", marginBottom:"12px", textAlign:"center", boxShadow:"0 4px 20px rgba(99,102,241,0.4)" }}>
            <div style={{ color:"#bfdbfe", fontSize:"11px", letterSpacing:"2px", textTransform:"uppercase" }}>Your Goal</div>
            <div style={{ color:"white", fontSize:"32px", fontWeight:"bold", marginTop:"4px" }}>{level.goal}</div>
          </div>

          <GameWorld jumpY={jumpY} spinAngle={spinAngle} posX={posX} color={charColor}/>

          <MCQLevel key={lvIdx} level={level} onCorrect={onCorrect} onWrong={onWrong}/>

          {done && (
            <button onClick={next} style={{ marginTop:"12px", background:"linear-gradient(90deg,#2563eb,#7c3aed)", color:"white", border:"none", borderRadius:"10px", padding:"10px 32px", cursor:"pointer", fontWeight:"bold", fontSize:"15px", fontFamily:"inherit", boxShadow:"0 4px 16px rgba(99,102,241,0.4)" }}>
              {lvIdx+1>=LEVELS.length?"See Results 🏆":"Next Level →"}
            </button>
          )}
        </>
      ) : (
        <div style={{ textAlign:"center", background:"#1e293b", borderRadius:"20px", padding:"40px", border:"2px solid #3b82f6", maxWidth:"400px", width:"100%" }}>
          <div style={{ fontSize:"60px", marginBottom:"12px" }}>🏆</div>
          <h2 style={{ color:"#fbbf24", fontSize:"26px", margin:"0 0 8px" }}>Game Complete!</h2>
          <div style={{ fontSize:"60px", fontWeight:"900", color:score===LEVELS.length?"#22c55e":"#3b82f6" }}>{score}/{LEVELS.length}</div>
          <p style={{ color:score===LEVELS.length?"#22c55e":"#94a3b8", fontSize:score===LEVELS.length?"28px":"14px", fontWeight:score===LEVELS.length?"900":"normal", margin:"8px 0 24px" }}>
            {score===LEVELS.length?"YOU ARE A GENIUS!":score>=3?"Great work! Keep it up! 💪":"Good try! Play again to improve! 🎮"}
          </p>
          <button onClick={restart} style={{ background:"linear-gradient(90deg,#2563eb,#7c3aed)", color:"white", border:"none", borderRadius:"10px", padding:"12px 32px", cursor:"pointer", fontWeight:"bold", fontSize:"16px", fontFamily:"inherit" }}>
            Play Again 🔄
          </button>
        </div>
      )}
    </div>
  );
}