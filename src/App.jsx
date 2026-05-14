import { useState, useEffect, useCallback, useRef } from "react";
import { ALL_QUESTIONS } from "./data";

const CATEGORY_COLORS = {};
ALL_QUESTIONS.forEach(q => { CATEGORY_COLORS[q.cat] = q.cat; });

const CAT_COLORS = [
  "#6366f1","#8b5cf6","#a855f7","#ec4899","#f59e0b",
  "#10b981","#0ea5e9","#06b6d4","#84cc16","#f97316",
  "#ef4444","#0891b2","#dc2626","#b45309","#14b8a6",
  "#7c3aed","#4f46e5","#64748b","#0d9488","#16a34a"
];

const ALL_CATS = [...new Set(ALL_QUESTIONS.map(q => q.cat))];
const catColorMap = {};
ALL_CATS.forEach((cat, i) => { catColorMap[cat] = CAT_COLORS[i % CAT_COLORS.length]; });

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MCQApp() {
  const [mode, setMode] = useState("home"); // home, quiz, review, results
  const [selectedCats, setSelectedCats] = useState(new Set(ALL_CATS));
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [showExp, setShowExp] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timeMode, setTimeMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [reviewCat, setReviewCat] = useState("All");
  const timerRef = useRef(null);

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    } else if (timerActive && timeLeft === 0 && mode === "quiz") {
      handleNext(true);
    }
    return () => clearTimeout(timerRef.current);
  }, [timerActive, timeLeft]);

  const startQuiz = (catSet, timed) => {
    const pool = ALL_QUESTIONS.filter(q => catSet.has(q.cat));
    const shuffled = shuffle(pool);
    setQuestions(shuffled);
    setCurrentIdx(0);
    setAnswers({});
    setSelected(null);
    setShowExp(false);
    setTimeMode(timed);
    setMode("quiz");
    if (timed) { setTimeLeft(30); setTimerActive(true); }
  };

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExp(true);
    setTimerActive(false);
    const q = questions[currentIdx];
    setAnswers(a => ({ ...a, [q.id]: idx }));
  };

  const handleNext = (timeout = false) => {
    if (timeout && selected === null) {
      const q = questions[currentIdx];
      setAnswers(a => ({ ...a, [q.id]: -1 }));
    }
    if (currentIdx + 1 >= questions.length) {
      setMode("results");
      setTimerActive(false);
      return;
    }
    setCurrentIdx(i => i + 1);
    setSelected(null);
    setShowExp(false);
    if (timeMode) { setTimeLeft(30); setTimerActive(true); }
  };

  const toggleCat = (cat) => {
    setSelectedCats(prev => {
      const next = new Set(prev);
      if (next.has(cat)) { if (next.size > 1) next.delete(cat); }
      else next.add(cat);
      return next;
    });
  };

  const score = Object.entries(answers).reduce((acc, [id, ans]) => {
    const q = ALL_QUESTIONS.find(q => q.id === Number(id));
    return acc + (q && ans === q.ans ? 1 : 0);
  }, 0);

  const filteredReview = ALL_QUESTIONS.filter(q => {
    const matchCat = reviewCat === "All" || q.cat === reviewCat;
    const matchSearch = searchTerm === "" || q.q.toLowerCase().includes(searchTerm.toLowerCase()) || q.opts.some(o => o.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchCat && matchSearch;
  });

  // HOME
  if (mode === "home") return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e2e8f0", fontFamily: "'Segoe UI', system-ui, sans-serif", padding: "0" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 16px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 13, letterSpacing: 4, color: "#6366f1", fontWeight: 700, marginBottom: 12, textTransform: "uppercase" }}>Interview Preparation</div>
          <h1 style={{ fontSize: "clamp(28px,5vw,52px)", fontWeight: 900, margin: "0 0 12px", background: "linear-gradient(135deg, #6366f1, #a855f7, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Express · MongoDB · Security
          </h1>
          <p style={{ color: "#94a3b8", fontSize: 17, margin: 0 }}>
            {ALL_QUESTIONS.length} interview-level MCQs · Medium to Hard · Topics: Express, REST, MongoDB, Mongoose, CAP Theorem, Cookies, Sessions, Security Headers
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 8, marginBottom: 32 }}>
          {ALL_CATS.map(cat => (
            <button key={cat} onClick={() => toggleCat(cat)} style={{
              padding: "8px 10px", borderRadius: 8, border: `2px solid ${selectedCats.has(cat) ? catColorMap[cat] : "#2d2d3d"}`,
              background: selectedCats.has(cat) ? `${catColorMap[cat]}20` : "#141420",
              color: selectedCats.has(cat) ? catColorMap[cat] : "#64748b",
              fontSize: 11, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", textAlign: "left",
              display: "flex", alignItems: "center", gap: 6
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: selectedCats.has(cat) ? catColorMap[cat] : "#3d3d4d", flexShrink: 0 }} />
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 16 }}>
          <button onClick={() => setSelectedCats(new Set(ALL_CATS))} style={{ padding: "6px 16px", borderRadius: 6, border: "1px solid #3d3d5c", background: "#1a1a2e", color: "#94a3b8", cursor: "pointer", fontSize: 12 }}>Select All</button>
          <button onClick={() => setSelectedCats(new Set([ALL_CATS[0]]))} style={{ padding: "6px 16px", borderRadius: 6, border: "1px solid #3d3d5c", background: "#1a1a2e", color: "#94a3b8", cursor: "pointer", fontSize: 12 }}>Clear</button>
        </div>

        <div style={{ textAlign: "center", color: "#64748b", fontSize: 13, marginBottom: 28 }}>
          {ALL_QUESTIONS.filter(q => selectedCats.has(q.cat)).length} questions selected from {selectedCats.size} categories
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => startQuiz(selectedCats, false)} style={{
            padding: "14px 36px", borderRadius: 12, border: "none",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff",
            fontSize: 16, fontWeight: 700, cursor: "pointer", transition: "transform 0.15s",
          }} onMouseOver={e => e.currentTarget.style.transform = "scale(1.03)"} onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}>
            🎯 Start Quiz
          </button>
          <button onClick={() => startQuiz(selectedCats, true)} style={{
            padding: "14px 36px", borderRadius: 12, border: "2px solid #f59e0b",
            background: "transparent", color: "#f59e0b",
            fontSize: 16, fontWeight: 700, cursor: "pointer"
          }}>
            ⏱ Timed (30s)
          </button>
          <button onClick={() => setMode("review")} style={{
            padding: "14px 36px", borderRadius: 12, border: "2px solid #10b981",
            background: "transparent", color: "#10b981",
            fontSize: 16, fontWeight: 700, cursor: "pointer"
          }}>
            📚 Browse All
          </button>
        </div>
      </div>
    </div>
  );

  // BROWSE / REVIEW
  if (mode === "review") return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e2e8f0", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <button onClick={() => setMode("home")} style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #3d3d5c", background: "#141420", color: "#94a3b8", cursor: "pointer" }}>← Home</button>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>Browse All Questions ({filteredReview.length})</h2>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search questions..." style={{
              flex: "1 1 200px", padding: "10px 14px", borderRadius: 8, border: "1px solid #3d3d5c",
              background: "#141420", color: "#e2e8f0", fontSize: 14, outline: "none"
            }} />
          <select value={reviewCat} onChange={e => setReviewCat(e.target.value)} style={{
            padding: "10px 14px", borderRadius: 8, border: "1px solid #3d3d5c",
            background: "#141420", color: "#e2e8f0", fontSize: 13, cursor: "pointer"
          }}>
            <option value="All">All Categories</option>
            {ALL_CATS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filteredReview.map((q, i) => (
            <div key={q.id} style={{ background: "#141420", borderRadius: 10, border: "1px solid #2d2d3d", padding: "16px 18px" }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                <span style={{ background: `${catColorMap[q.cat]}20`, color: catColorMap[q.cat], padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>{q.cat}</span>
                <span style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 14 }}>Q{q.id}: {q.q}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                {q.opts.map((opt, oi) => (
                  <div key={oi} style={{
                    padding: "6px 10px", borderRadius: 6,
                    background: oi === q.ans ? "#10b98120" : "#0a0a0f",
                    border: `1px solid ${oi === q.ans ? "#10b981" : "#2d2d3d"}`,
                    color: oi === q.ans ? "#10b981" : "#94a3b8", fontSize: 13
                  }}>
                    {oi === q.ans ? "✓ " : ""}{opt}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 10, color: "#64748b", fontSize: 12, fontStyle: "italic", whiteSpace: "pre-wrap" }}>
                💡 {q.exp}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // RESULTS
  if (mode === "results") {
    const pct = Math.round((score / questions.length) * 100);
    const grade = pct >= 85 ? { label: "Excellent!", color: "#10b981" } : pct >= 70 ? { label: "Good", color: "#6366f1" } : pct >= 50 ? { label: "Average", color: "#f59e0b" } : { label: "Needs Work", color: "#ef4444" };
    const wrongOnes = questions.filter(q => answers[q.id] !== q.ans);
    return (
      <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e2e8f0", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🎓</div>
          <h2 style={{ fontSize: 32, fontWeight: 900, margin: "0 0 8px", color: grade.color }}>{grade.label}</h2>
          <div style={{ fontSize: 20, marginBottom: 8 }}><span style={{ color: grade.color, fontWeight: 800, fontSize: 40 }}>{pct}%</span></div>
          <div style={{ color: "#94a3b8", marginBottom: 32 }}>{score} / {questions.length} correct</div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 40 }}>
            <button onClick={() => startQuiz(selectedCats, timeMode)} style={{ padding: "12px 24px", borderRadius: 10, border: "none", background: "#6366f1", color: "#fff", fontWeight: 700, cursor: "pointer" }}>🔄 Retry</button>
            <button onClick={() => { setMode("quiz"); setCurrentIdx(0); setSelected(null); setShowExp(false); if (timeMode) { setTimeLeft(30); setTimerActive(true); } }} style={{ padding: "12px 24px", borderRadius: 10, border: "2px solid #6366f1", background: "transparent", color: "#6366f1", fontWeight: 700, cursor: "pointer" }}>Review Answers</button>
            <button onClick={() => setMode("home")} style={{ padding: "12px 24px", borderRadius: 10, border: "2px solid #3d3d5c", background: "transparent", color: "#94a3b8", fontWeight: 700, cursor: "pointer" }}>🏠 Home</button>
          </div>

          {wrongOnes.length > 0 && (
            <div style={{ textAlign: "left" }}>
              <h3 style={{ color: "#ef4444", marginBottom: 16 }}>❌ Incorrect Answers ({wrongOnes.length})</h3>
              {wrongOnes.map(q => (
                <div key={q.id} style={{ background: "#141420", borderRadius: 10, border: "1px solid #ef444440", padding: 16, marginBottom: 10 }}>
                  <div style={{ fontWeight: 600, marginBottom: 8, whiteSpace: "pre-wrap" }}>{q.q}</div>
                  <div style={{ color: "#ef4444", fontSize: 13, marginBottom: 4 }}>Your answer: {answers[q.id] === -1 ? "⏱ Timed out" : q.opts[answers[q.id]]}</div>
                  <div style={{ color: "#10b981", fontSize: 13, marginBottom: 6 }}>Correct: {q.opts[q.ans]}</div>
                  <div style={{ color: "#64748b", fontSize: 12, whiteSpace: "pre-wrap" }}>💡 {q.exp}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // QUIZ
  const q = questions[currentIdx];
  if (!q) return null;
  const progress = ((currentIdx + 1) / questions.length) * 100;
  const catColor = catColorMap[q.cat] || "#6366f1";

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e2e8f0", fontFamily: "'Segoe UI', system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
      {/* Top bar */}
      <div style={{ background: "#141420", borderBottom: "1px solid #2d2d3d", padding: "12px 20px", display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={() => { setMode("home"); setTimerActive(false); }} style={{ padding: "6px 14px", borderRadius: 6, border: "1px solid #3d3d5c", background: "transparent", color: "#94a3b8", cursor: "pointer", fontSize: 12 }}>← Home</button>
        <div style={{ flex: 1 }}>
          <div style={{ height: 4, background: "#2d2d3d", borderRadius: 2 }}>
            <div style={{ height: "100%", borderRadius: 2, background: `linear-gradient(90deg, ${catColor}, ${catColor}aa)`, width: `${progress}%`, transition: "width 0.3s" }} />
          </div>
        </div>
        <span style={{ fontSize: 13, color: "#94a3b8", whiteSpace: "nowrap" }}>{currentIdx + 1}/{questions.length}</span>
        {timeMode && (
          <div style={{
            padding: "4px 12px", borderRadius: 20,
            background: timeLeft <= 10 ? "#ef444420" : "#1a1a2e",
            border: `1px solid ${timeLeft <= 10 ? "#ef4444" : "#3d3d5c"}`,
            color: timeLeft <= 10 ? "#ef4444" : "#94a3b8",
            fontSize: 14, fontWeight: 700, minWidth: 50, textAlign: "center"
          }}>
            {timeLeft}s
          </div>
        )}
        <div style={{ fontSize: 12, color: "#10b981", fontWeight: 600 }}>{score} ✓</div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, maxWidth: 740, margin: "0 auto", padding: "28px 16px", width: "100%" }}>
        <div style={{ marginBottom: 20 }}>
          <span style={{ background: `${catColor}20`, color: catColor, padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{q.cat}</span>
        </div>

        <h2 style={{ fontSize: "clamp(15px,2.5vw,20px)", fontWeight: 700, lineHeight: 1.5, marginBottom: 28, color: "#f1f5f9", whiteSpace: "pre-wrap" }}>
          Q{currentIdx + 1}. {q.q}
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.opts.map((opt, oi) => {
            let bg = "#141420", border = "#2d2d3d", color = "#cbd5e1";
            if (selected !== null) {
              if (oi === q.ans) { bg = "#10b98115"; border = "#10b981"; color = "#10b981"; }
              else if (oi === selected && selected !== q.ans) { bg = "#ef444415"; border = "#ef4444"; color = "#ef4444"; }
            } else if (selected === null) {
              // hover hint via onMouseOver
            }
            return (
              <button key={oi} onClick={() => handleSelect(oi)}
                onMouseOver={e => { if (selected === null) e.currentTarget.style.borderColor = catColor; }}
                onMouseOut={e => { if (selected === null) e.currentTarget.style.borderColor = "#2d2d3d"; }}
                style={{
                  padding: "14px 18px", borderRadius: 10, border: `2px solid ${border}`,
                  background: bg, color, textAlign: "left", cursor: selected !== null ? "default" : "pointer",
                  fontSize: 15, fontWeight: 500, transition: "all 0.15s", display: "flex", alignItems: "center", gap: 12
                }}>
                <span style={{
                  width: 26, height: 26, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: selected !== null && oi === q.ans ? "#10b981" : selected === oi && selected !== q.ans ? "#ef4444" : "#2d2d3d",
                  color: selected !== null && (oi === q.ans || oi === selected) ? "#fff" : "#94a3b8",
                  fontSize: 12, fontWeight: 700, flexShrink: 0
                }}>
                  {selected !== null && oi === q.ans ? "✓" : selected === oi && oi !== q.ans ? "✗" : String.fromCharCode(65 + oi)}
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {showExp && (
          <div style={{ marginTop: 20, padding: 16, background: "#0d1f13", border: "1px solid #10b98150", borderRadius: 10 }}>
            <div style={{ color: "#10b981", fontWeight: 700, marginBottom: 6, fontSize: 13 }}>💡 Explanation</div>
            <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{q.exp}</div>
          </div>
        )}

        {selected !== null && (
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button onClick={() => handleNext()} style={{
              padding: "12px 40px", borderRadius: 10, border: "none",
              background: `linear-gradient(135deg, ${catColor}, ${catColor}bb)`, color: "#fff",
              fontSize: 16, fontWeight: 700, cursor: "pointer"
            }}>
              {currentIdx + 1 >= questions.length ? "See Results →" : "Next Question →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
