import { useState, useEffect, useCallback } from "react";

const DOMAINS = [
  { id: "alimentary", label: "Alimentary Tract", color: "#4ade80", priority: 1, weekStart: 1, weekEnd: 12 },
  { id: "abdomen", label: "Abdomen", color: "#34d399", priority: 2, weekStart: 13, weekEnd: 24 },
  { id: "scc", label: "SCC / Trauma", color: "#2dd4bf", priority: 3, weekStart: 25, weekEnd: 34 },
  { id: "specialties", label: "Surgical Specialties", color: "#22d3ee", priority: 4, weekStart: 35, weekEnd: 42 },
  { id: "breast", label: "Breast / Endocrine", color: "#60a5fa", priority: 5, weekStart: 43, weekEnd: 48 },
  { id: "general", label: "General Surgical Knowledge", color: "#a78bfa", priority: 6, weekStart: 1, weekEnd: 48 },
];

const RECURRING_FAILURES = [
  "Pancreatic pathology", "GI bleeding (upper + lower)", "Abdominal compartment syndrome",
  "Hepatic lesions & abscess", "Hernias (ventral, inguinal, hiatal)", "Opportunistic infections",
  "Neurogenic shock", "Esophageal pathology", "VTE prophylaxis & management", "Hyperparathyroidism",
];

const CURRICULUM = [
  { week: 1, domain: "alimentary", focus: "Esophagus: anatomy, motility disorders, perforation, stricture", chapters: "Ch 42" },
  { week: 2, domain: "alimentary", focus: "GERD, Barrett's esophagus, hiatal hernia", chapters: "Ch 43" },
  { week: 3, domain: "alimentary", focus: "Stomach: PUD, gastric cancer, postgastrectomy syndromes", chapters: "Ch 49" },
  { week: 4, domain: "alimentary", focus: "Small intestine: obstruction, Crohn's, fistula, bleeding", chapters: "Ch 50" },
  { week: 5, domain: "alimentary", focus: "Appendix: appendicitis, appendiceal neoplasms", chapters: "Ch 51" },
  { week: 6, domain: "alimentary", focus: "Colon: diverticulitis, polyps, cancer, obstruction", chapters: "Ch 52" },
  { week: 7, domain: "alimentary", focus: "Rectum: rectal cancer, prolapse, resection techniques", chapters: "Ch 52" },
  { week: 8, domain: "alimentary", focus: "Anus: hemorrhoids, fistula, abscess, anal cancer", chapters: "Ch 53" },
  { week: 9, domain: "alimentary", focus: "Acute GI hemorrhage: upper and lower", chapters: "Ch 47" },
  { week: 10, domain: "alimentary", focus: "IBD: operative management of Crohn's and UC", chapters: "Ch 52" },
  { week: 11, domain: "alimentary", focus: "Morbid obesity: bariatric procedures, complications", chapters: "Ch 48" },
  { week: 12, domain: "alimentary", focus: "Alimentary tract review + recurring failures", chapters: "Ch 42–53" },
  { week: 13, domain: "abdomen", focus: "Liver: anatomy, hepatic lesions (benign and malignant)", chapters: "Ch 54" },
  { week: 14, domain: "abdomen", focus: "Liver: abscess, portal hypertension, varices", chapters: "Ch 54" },
  { week: 15, domain: "abdomen", focus: "Biliary: cholelithiasis, cholecystitis, cholangitis", chapters: "Ch 55" },
  { week: 16, domain: "abdomen", focus: "Biliary: choledocholithiasis, biliary injury, cancer", chapters: "Ch 55" },
  { week: 17, domain: "abdomen", focus: "Pancreas: acute pancreatitis, necrosis, pseudocyst", chapters: "Ch 56" },
  { week: 18, domain: "abdomen", focus: "Pancreas: chronic pancreatitis, cystic neoplasms, PDAC", chapters: "Ch 56" },
  { week: 19, domain: "abdomen", focus: "Pancreas: endocrine tumors, distal pancreatectomy, Whipple", chapters: "Ch 56" },
  { week: 20, domain: "abdomen", focus: "Spleen: splenectomy, splenic injury, postsplenectomy sepsis", chapters: "Ch 57" },
  { week: 21, domain: "abdomen", focus: "Hernias: inguinal, femoral, ventral, hiatal — repair principles", chapters: "Ch 45" },
  { week: 22, domain: "abdomen", focus: "Acute abdomen: diagnosis, laparoscopy, decision-making", chapters: "Ch 46" },
  { week: 23, domain: "abdomen", focus: "Abdominal wall: complex reconstruction, component separation", chapters: "Ch 44" },
  { week: 24, domain: "abdomen", focus: "Abdomen review + recurring failures", chapters: "Ch 44–57" },
  { week: 25, domain: "scc", focus: "Trauma: initial assessment, ATLS principles, damage control", chapters: "Ch 17" },
  { week: 26, domain: "scc", focus: "Trauma: abdominal, hepatic, splenic, colon/rectal injury", chapters: "Ch 17" },
  { week: 27, domain: "scc", focus: "Trauma: thoracic, diaphragmatic, tracheal, vascular injury", chapters: "Ch 17" },
  { week: 28, domain: "scc", focus: "Shock: hypovolemic, neurogenic, septic, anaphylactic", chapters: "Ch 4" },
  { week: 29, domain: "scc", focus: "Critical care: ARDS, ventilator management, abdominal compartment syndrome", chapters: "Ch 22" },
  { week: 30, domain: "scc", focus: "Infections: HAI, opportunistic, fungal, bacterial", chapters: "Ch 11" },
  { week: 31, domain: "scc", focus: "Surgical complications: postop delirium, renal failure, pulmonary", chapters: "Ch 12" },
  { week: 32, domain: "scc", focus: "Geriatric surgery: perioperative risk, frailty, outcomes", chapters: "Ch 13" },
  { week: 33, domain: "scc", focus: "Transplantation: immunology, rejection, post-transplant malignancy", chapters: "Ch 25–28" },
  { week: 34, domain: "scc", focus: "SCC/Trauma review + recurring failures", chapters: "Ch 4–28" },
  { week: 35, domain: "specialties", focus: "Vascular: aortic disease, dissection, peripheral arterial", chapters: "Ch 62–63" },
  { week: 36, domain: "specialties", focus: "Vascular: acute limb ischemia, VTE, venous disease", chapters: "Ch 64–65" },
  { week: 37, domain: "specialties", focus: "Chest: lung cancer, pneumothorax, pleural disease", chapters: "Ch 58" },
  { week: 38, domain: "specialties", focus: "Chest: thoracic trauma, mediastinum, cardiac", chapters: "Ch 59–61" },
  { week: 39, domain: "specialties", focus: "Pediatric: appendicitis, hernias, Wilms, malrotation", chapters: "Ch 67" },
  { week: 40, domain: "specialties", focus: "Gynecology + urology: ectopic, ovarian, ureteral injury", chapters: "Ch 71–74" },
  { week: 41, domain: "specialties", focus: "Plastic: skin grafting, wound care, soft tissue", chapters: "Ch 69" },
  { week: 42, domain: "specialties", focus: "Specialties review + recurring failures", chapters: "Ch 58–74" },
  { week: 43, domain: "breast", focus: "Breast: benign disease, fibroadenoma, mastitis", chapters: "Ch 35" },
  { week: 44, domain: "breast", focus: "Breast: cancer — invasive, DCIS, LCIS, male, pregnancy", chapters: "Ch 35" },
  { week: 45, domain: "breast", focus: "Thyroid: nodule, cancer, thyroidectomy, thyroiditis", chapters: "Ch 37" },
  { week: 46, domain: "breast", focus: "Parathyroid: hyperparathyroidism, parathyroidectomy", chapters: "Ch 38" },
  { week: 47, domain: "breast", focus: "Adrenal + MEN syndromes: pheochromocytoma, Cushing's", chapters: "Ch 40–41" },
  { week: 48, domain: "breast", focus: "Full curriculum review — weakest domains priority", chapters: "All" },
];

const WEEK_START_DATE = new Date("2026-05-19");

function getCurrentWeek() {
  const now = new Date();
  const diff = now - WEEK_START_DATE;
  const weeks = Math.floor(diff / (7 * 24 * 60 * 60 * 1000)) + 1;
  return Math.min(Math.max(weeks, 1), 48);
}

function getInitialStats() {
  return {
    totalQuestions: 0,
    totalCorrect: 0,
    streak: 0,
    lastStudyDate: null,
    domainStats: Object.fromEntries(DOMAINS.map(d => [d.id, { correct: 0, total: 0 }])),
    weeklyQuestions: 0,
    weeklyCorrect: 0,
    weekStart: new Date().toDateString(),
    sessionsCompleted: 0,
  };
}

// Stats stored in localStorage (works in standalone web app)
function loadStats() {
  try {
    const raw = localStorage.getItem("surgical-stats");
    if (!raw) return getInitialStats();
    const saved = JSON.parse(raw);
    if (saved.weekStart !== new Date().toDateString()) {
      saved.weeklyQuestions = 0;
      saved.weeklyCorrect = 0;
      saved.weekStart = new Date().toDateString();
    }
    return saved;
  } catch { return getInitialStats(); }
}

function saveStats(stats) {
  try { localStorage.setItem("surgical-stats", JSON.stringify(stats)); } catch {}
}

// API call goes through local Express proxy
async function fetchQuestion(domain, topic, previousTopics = []) {
  const domainObj = DOMAINS.find(d => d.id === domain);
  const avoidList = previousTopics.slice(-5).join(", ");

  const prompt = `You are a surgical education expert generating ABSITE-style exam questions for a PGY-4 general surgery resident at Nazarbayev University School of Medicine.

Generate ONE high-quality multiple-choice question about: ${domainObj?.label} — specifically: ${topic}

Requirements:
- Clinical scenario format (patient presentation → question)
- 4 answer options (A, B, C, D)
- One definitively correct answer
- Sabiston-level depth — not trivial, not impossible
- Avoid these recent topics: ${avoidList || "none"}
- Focus on decision points, management algorithms, operative indications, or mechanisms that appear on ABSITE

Respond ONLY with valid JSON, no markdown, no preamble:
{
  "question": "...",
  "options": {"A": "...", "B": "...", "C": "...", "D": "..."},
  "correct": "A",
  "explanation": "2-3 sentences explaining why correct and why others are wrong. Reference Sabiston principles.",
  "topic": "specific topic tag",
  "difficulty": "medium"
}`;

  const response = await fetch("/api/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  const text = data.content?.find(b => b.type === "text")?.text || "";
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --green: #4ade80; --green-dark: #16a34a; --green-dim: #166534;
    --bg: #0a0f0a; --surface: #111711; --surface2: #1a2218;
    --border: #1f3326; --text: #e2f0e4; --text-dim: #6b8f71;
    --mono: 'IBM Plex Mono', monospace; --sans: 'IBM Plex Sans', sans-serif;
  }
  body { background: var(--bg); color: var(--text); font-family: var(--sans); }
  .app { max-width: 420px; margin: 0 auto; min-height: 100vh; display: flex; flex-direction: column; padding-bottom: 80px; }
  .header { padding: 20px 20px 12px; border-bottom: 1px solid var(--border); background: var(--bg); position: sticky; top: 0; z-index: 10; }
  .header-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px; }
  .logo { font-family: var(--mono); font-size: 11px; color: var(--green); letter-spacing: 0.12em; text-transform: uppercase; }
  .week-badge { font-family: var(--mono); font-size: 10px; color: var(--text-dim); background: var(--surface2); padding: 3px 8px; border-radius: 3px; border: 1px solid var(--border); }
  .week-focus { font-size: 12px; color: var(--text-dim); font-family: var(--mono); line-height: 1.4; }
  .week-focus span { color: var(--green); }
  .nav { display: flex; position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 420px; background: var(--surface); border-top: 1px solid var(--border); z-index: 20; }
  .nav-btn { flex: 1; padding: 12px 4px 10px; background: none; border: none; color: var(--text-dim); font-family: var(--mono); font-size: 9px; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 4px; transition: color 0.15s; }
  .nav-btn.active { color: var(--green); }
  .nav-btn svg { width: 18px; height: 18px; }
  .page { padding: 16px 20px; flex: 1; }
  .quiz-domain-selector { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px; }
  .domain-chip { font-family: var(--mono); font-size: 9px; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; border-radius: 2px; border: 1px solid var(--border); background: var(--surface); color: var(--text-dim); cursor: pointer; transition: all 0.15s; }
  .domain-chip.active { border-color: var(--green); color: var(--green); background: var(--green-dim); }
  .question-card { background: var(--surface); border: 1px solid var(--border); border-radius: 6px; padding: 20px; margin-bottom: 12px; }
  .question-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  .question-tag { font-family: var(--mono); font-size: 9px; color: var(--green); letter-spacing: 0.1em; text-transform: uppercase; }
  .question-num { font-family: var(--mono); font-size: 9px; color: var(--text-dim); }
  .question-text { font-size: 14px; line-height: 1.65; color: var(--text); margin-bottom: 20px; }
  .options { display: flex; flex-direction: column; gap: 8px; }
  .option-btn { display: flex; align-items: flex-start; gap: 12px; padding: 12px 14px; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px; cursor: pointer; text-align: left; transition: all 0.15s; width: 100%; }
  .option-btn:hover:not(:disabled) { border-color: var(--green); }
  .option-btn.correct { border-color: var(--green); background: var(--green-dim); }
  .option-btn.wrong { border-color: #ef4444; background: #1a0a0a; }
  .option-btn:disabled { cursor: default; }
  .option-letter { font-family: var(--mono); font-size: 11px; color: var(--text-dim); font-weight: 600; min-width: 16px; margin-top: 1px; }
  .option-btn.correct .option-letter { color: var(--green); }
  .option-btn.wrong .option-letter { color: #ef4444; }
  .option-text { font-size: 13px; line-height: 1.5; color: var(--text); }
  .explanation-card { background: var(--green-dim); border: 1px solid var(--green-dark); border-radius: 4px; padding: 14px; margin-top: 12px; font-size: 13px; line-height: 1.6; color: #bbf7d0; }
  .explanation-label { font-family: var(--mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--green); margin-bottom: 6px; }
  .result-indicator { display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 4px; margin-top: 12px; font-family: var(--mono); font-size: 11px; letter-spacing: 0.06em; }
  .result-correct { background: var(--green-dim); border: 1px solid var(--green-dark); color: var(--green); }
  .result-wrong { background: #1a0808; border: 1px solid #7f1d1d; color: #f87171; }
  .next-btn { width: 100%; padding: 14px; background: var(--green); color: #0a0f0a; border: none; border-radius: 4px; font-family: var(--mono); font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; margin-top: 12px; transition: opacity 0.15s; }
  .next-btn:hover { opacity: 0.85; }
  .loading-card { background: var(--surface); border: 1px solid var(--border); border-radius: 6px; padding: 40px 20px; text-align: center; }
  .loading-dot { display: inline-block; width: 6px; height: 6px; background: var(--green); border-radius: 50%; margin: 0 3px; animation: pulse 1.2s ease-in-out infinite; }
  .loading-dot:nth-child(2) { animation-delay: 0.2s; }
  .loading-dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes pulse { 0%, 80%, 100% { opacity: 0.2; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1); } }
  .loading-label { font-family: var(--mono); font-size: 10px; color: var(--text-dim); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 12px; }
  .stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
  .stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: 5px; padding: 14px; }
  .stat-label { font-family: var(--mono); font-size: 9px; color: var(--text-dim); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 6px; }
  .stat-value { font-family: var(--mono); font-size: 28px; color: var(--green); font-weight: 600; line-height: 1; }
  .stat-sub { font-family: var(--mono); font-size: 9px; color: var(--text-dim); margin-top: 4px; }
  .section-title { font-family: var(--mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-dim); margin-bottom: 10px; padding-bottom: 6px; border-bottom: 1px solid var(--border); }
  .domain-bar-row { margin-bottom: 12px; }
  .domain-bar-header { display: flex; justify-content: space-between; margin-bottom: 5px; }
  .domain-bar-name { font-size: 12px; color: var(--text); }
  .domain-bar-pct { font-family: var(--mono); font-size: 11px; color: var(--text-dim); }
  .domain-bar-track { height: 4px; background: var(--surface2); border-radius: 2px; overflow: hidden; }
  .domain-bar-fill { height: 100%; border-radius: 2px; transition: width 0.5s ease; }
  .weak-list { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
  .weak-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--surface); border: 1px solid var(--border); border-radius: 4px; font-size: 12px; color: var(--text); }
  .weak-dot { width: 6px; height: 6px; border-radius: 50%; background: #ef4444; flex-shrink: 0; }
  .week-row { display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--border); align-items: flex-start; }
  .week-num { font-family: var(--mono); font-size: 10px; color: var(--text-dim); min-width: 32px; padding-top: 2px; }
  .week-content { flex: 1; }
  .week-domain-tag { display: inline-block; font-family: var(--mono); font-size: 8px; letter-spacing: 0.1em; text-transform: uppercase; padding: 2px 7px; border-radius: 2px; margin-bottom: 4px; border: 1px solid; }
  .week-focus-text { font-size: 12px; color: var(--text); line-height: 1.4; }
  .week-chapters { font-family: var(--mono); font-size: 9px; color: var(--text-dim); margin-top: 2px; }
  .current-week-row { background: var(--surface); border-radius: 4px; padding: 12px; margin-bottom: 2px; }
  .current-badge { font-family: var(--mono); font-size: 8px; background: var(--green); color: #0a0f0a; padding: 2px 6px; border-radius: 2px; letter-spacing: 0.08em; text-transform: uppercase; margin-left: 6px; }
  .scroll-list { overflow-y: auto; max-height: 60vh; }
  .recurring-section { background: var(--surface); border: 1px solid var(--border); border-radius: 5px; padding: 14px; margin-bottom: 16px; }
  .recurring-title { font-family: var(--mono); font-size: 9px; color: #f97316; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 10px; }
  .recurring-chip { display: inline-block; font-size: 11px; padding: 3px 8px; background: var(--surface2); border: 1px solid #7c2d12; border-radius: 3px; color: #fdba74; margin: 3px; }
  .session-complete { text-align: center; padding: 30px 20px; }
  .complete-icon { font-size: 48px; margin-bottom: 12px; }
  .complete-title { font-family: var(--mono); font-size: 14px; color: var(--green); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }
  .complete-score { font-family: var(--mono); font-size: 36px; color: var(--text); font-weight: 600; margin-bottom: 6px; }
  .complete-sub { font-size: 12px; color: var(--text-dim); margin-bottom: 20px; }
`;

export default function App() {
  const [tab, setTab] = useState("quiz");
  const [stats, setStats] = useState(() => loadStats());
  const [currentWeek] = useState(getCurrentWeek());
  const [selectedDomain, setSelectedDomain] = useState("alimentary");
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [sessionQuestions, setSessionQuestions] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTopics, setSessionTopics] = useState([]);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [error, setError] = useState(null);

  const SESSION_LENGTH = 5;
  const weekData = CURRICULUM.find(w => w.week === currentWeek);
  const domainObj = DOMAINS.find(d => d.id === selectedDomain);

  async function loadQuestion() {
    setLoading(true); setError(null); setSelectedAnswer(null); setAnswered(false); setQuestion(null);
    const useRecurring = Math.random() < 0.25;
    const topic = useRecurring
      ? RECURRING_FAILURES[Math.floor(Math.random() * RECURRING_FAILURES.length)]
      : (weekData?.domain === selectedDomain ? weekData.focus : domainObj?.label);
    try {
      const q = await fetchQuestion(selectedDomain, topic, sessionTopics);
      setQuestion(q);
      setSessionTopics(prev => [...prev, q.topic || topic]);
    } catch (e) {
      setError("Failed to generate question. Is the server running?");
    } finally { setLoading(false); }
  }

  function handleAnswer(letter) {
    if (answered) return;
    setSelectedAnswer(letter); setAnswered(true);
    const correct = letter === question.correct;
    const newQ = sessionQuestions + 1;
    setSessionQuestions(newQ);
    if (correct) setSessionCorrect(c => c + 1);
    const today = new Date().toDateString();
    const ns = { ...stats };
    ns.totalQuestions += 1; if (correct) ns.totalCorrect += 1;
    ns.weeklyQuestions += 1; if (correct) ns.weeklyCorrect += 1;
    ns.domainStats[selectedDomain].total += 1; if (correct) ns.domainStats[selectedDomain].correct += 1;
    if (ns.lastStudyDate !== today) {
      ns.streak = ns.lastStudyDate === new Date(Date.now() - 86400000).toDateString() ? ns.streak + 1 : 1;
    }
    ns.lastStudyDate = today;
    if (newQ >= SESSION_LENGTH) ns.sessionsCompleted += 1;
    setStats(ns); saveStats(ns);
    if (newQ >= SESSION_LENGTH) setTimeout(() => setSessionComplete(true), 1800);
  }

  function startNewSession() {
    setSessionQuestions(0); setSessionCorrect(0); setSessionTopics([]);
    setSessionComplete(false); setQuestion(null); setAnswered(false); setSelectedAnswer(null);
  }

  const overallPct = stats.totalQuestions > 0 ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100) : 0;
  const weeklyPct = stats.weeklyQuestions > 0 ? Math.round((stats.weeklyCorrect / stats.weeklyQuestions) * 100) : 0;
  const weakDomains = DOMAINS.filter(d => { const ds = stats.domainStats[d.id]; return ds.total >= 3 && (ds.correct / ds.total) < 0.6; })
    .sort((a, b) => (stats.domainStats[a.id].correct / stats.domainStats[a.id].total) - (stats.domainStats[b.id].correct / stats.domainStats[b.id].total));

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div className="header-top">
            <div className="logo">// ON QOL · STUDY</div>
            <div className="week-badge">WK {currentWeek} / 48</div>
          </div>
          {weekData && <div className="week-focus"><span>{DOMAINS.find(d => d.id === weekData.domain)?.label}</span>{" — "}{weekData.focus.split(":")[0]}</div>}
        </div>

        {tab === "quiz" && (
          <div className="page">
            <div className="quiz-domain-selector">
              {DOMAINS.slice(0, 5).map(d => (
                <button key={d.id} className={`domain-chip ${selectedDomain === d.id ? "active" : ""}`}
                  onClick={() => { setSelectedDomain(d.id); startNewSession(); }}>
                  {d.label.split(" ")[0]}
                </button>
              ))}
            </div>

            {sessionComplete ? (
              <div className="session-complete">
                <div className="complete-icon">{sessionCorrect >= 4 ? "🟢" : sessionCorrect >= 3 ? "🟡" : "🔴"}</div>
                <div className="complete-title">Session complete</div>
                <div className="complete-score">{sessionCorrect}/{SESSION_LENGTH}</div>
                <div className="complete-sub">{sessionCorrect >= 4 ? "Strong session." : sessionCorrect >= 3 ? "Solid. Push the weak ones." : "Review the explanations, then reload."}</div>
                <button className="next-btn" onClick={startNewSession}>New Session</button>
              </div>
            ) : !question && !loading ? (
              <div className="loading-card">
                <div style={{ marginBottom: 12, fontSize: 13, color: "var(--text-dim)" }}>
                  {sessionQuestions === 0 ? `${domainObj?.label} · ${SESSION_LENGTH} questions` : `${sessionQuestions}/${SESSION_LENGTH} done · ${sessionCorrect} correct`}
                </div>
                <button className="next-btn" onClick={loadQuestion} style={{ width: "auto", padding: "12px 28px" }}>
                  {sessionQuestions === 0 ? "Start Session" : "Next Question"}
                </button>
              </div>
            ) : loading ? (
              <div className="loading-card">
                <div><span className="loading-dot" /><span className="loading-dot" /><span className="loading-dot" /></div>
                <div className="loading-label">Generating question</div>
              </div>
            ) : error ? (
              <div className="loading-card">
                <div style={{ fontSize: 12, color: "#f87171", marginBottom: 12 }}>{error}</div>
                <button className="next-btn" onClick={loadQuestion} style={{ width: "auto", padding: "10px 20px" }}>Retry</button>
              </div>
            ) : (
              <>
                <div className="question-card">
                  <div className="question-meta">
                    <div className="question-tag">{question.topic}</div>
                    <div className="question-num">{sessionQuestions + 1}/{SESSION_LENGTH}</div>
                  </div>
                  <div className="question-text">{question.question}</div>
                  <div className="options">
                    {Object.entries(question.options).map(([letter, text]) => (
                      <button key={letter}
                        className={`option-btn ${answered ? letter === question.correct ? "correct" : letter === selectedAnswer ? "wrong" : "" : ""}`}
                        onClick={() => handleAnswer(letter)} disabled={answered}>
                        <span className="option-letter">{letter}</span>
                        <span className="option-text">{text}</span>
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <>
                      <div className={`result-indicator ${selectedAnswer === question.correct ? "result-correct" : "result-wrong"}`}>
                        {selectedAnswer === question.correct ? "✓ Correct" : `✗ Correct answer: ${question.correct}`}
                      </div>
                      <div className="explanation-card">
                        <div className="explanation-label">Explanation</div>
                        {question.explanation}
                      </div>
                    </>
                  )}
                </div>
                {answered && (
                  <button className="next-btn" onClick={sessionQuestions + 1 >= SESSION_LENGTH ? () => setSessionComplete(true) : loadQuestion}>
                    {sessionQuestions + 1 >= SESSION_LENGTH ? "View Results" : "Next Question →"}
                  </button>
                )}
              </>
            )}
          </div>
        )}

        {tab === "dashboard" && (
          <div className="page">
            <div className="stat-grid">
              <div className="stat-card"><div className="stat-label">Overall Accuracy</div><div className="stat-value">{overallPct}%</div><div className="stat-sub">{stats.totalCorrect}/{stats.totalQuestions} correct</div></div>
              <div className="stat-card"><div className="stat-label">Day Streak</div><div className="stat-value">{stats.streak}</div><div className="stat-sub">days in a row</div></div>
              <div className="stat-card"><div className="stat-label">This Week</div><div className="stat-value">{weeklyPct}%</div><div className="stat-sub">{stats.weeklyQuestions} questions</div></div>
              <div className="stat-card"><div className="stat-label">Sessions</div><div className="stat-value">{stats.sessionsCompleted}</div><div className="stat-sub">completed</div></div>
            </div>
            {weakDomains.length > 0 && (
              <>
                <div className="section-title">Weak Domains — Focus Here</div>
                <div className="weak-list">
                  {weakDomains.map(d => {
                    const ds = stats.domainStats[d.id];
                    const pct = Math.round((ds.correct / ds.total) * 100);
                    return (
                      <div key={d.id} className="weak-item">
                        <div className="weak-dot" />
                        <div style={{ flex: 1 }}>
                          <div style={{ marginBottom: 2 }}>{d.label}</div>
                          <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-dim)" }}>{pct}% correct · {ds.total} questions</div>
                        </div>
                        <button className="domain-chip active" onClick={() => { setSelectedDomain(d.id); setTab("quiz"); startNewSession(); }}>Study</button>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
            <div className="section-title">Domain Accuracy</div>
            {DOMAINS.map(d => {
              const ds = stats.domainStats[d.id];
              const pct = ds.total > 0 ? Math.round((ds.correct / ds.total) * 100) : 0;
              return (
                <div key={d.id} className="domain-bar-row">
                  <div className="domain-bar-header"><div className="domain-bar-name">{d.label}</div><div className="domain-bar-pct">{ds.total > 0 ? `${pct}% (${ds.total}q)` : "—"}</div></div>
                  <div className="domain-bar-track"><div className="domain-bar-fill" style={{ width: `${pct}%`, background: d.color }} /></div>
                </div>
              );
            })}
            <div style={{ marginTop: 16 }}>
              <div className="section-title">Recurring Failure Topics</div>
              <div className="recurring-section">
                <div className="recurring-title">⚡ Appear in every ABSITE — always in rotation</div>
                {RECURRING_FAILURES.map(t => <span key={t} className="recurring-chip">{t}</span>)}
              </div>
            </div>
          </div>
        )}

        {tab === "curriculum" && (
          <div className="page">
            <div className="recurring-section" style={{ marginBottom: 16 }}>
              <div className="recurring-title">⚡ Recurring Failure Topics — Every Session</div>
              {RECURRING_FAILURES.map(t => <span key={t} className="recurring-chip">{t}</span>)}
            </div>
            <div className="section-title">48-Week Curriculum</div>
            <div className="scroll-list">
              {CURRICULUM.map(w => {
                const d = DOMAINS.find(dom => dom.id === w.domain);
                const isCurrent = w.week === currentWeek;
                return (
                  <div key={w.week} className={`week-row ${isCurrent ? "current-week-row" : ""}`}>
                    <div className="week-num">W{w.week}{isCurrent && <span className="current-badge">Now</span>}</div>
                    <div className="week-content">
                      <div className="week-domain-tag" style={{ color: d?.color, borderColor: d?.color + "55", background: d?.color + "15" }}>{d?.label.split(" ")[0]}</div>
                      <div className="week-focus-text">{w.focus}</div>
                      <div className="week-chapters">{w.chapters}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <nav className="nav">
          <button className={`nav-btn ${tab === "quiz" ? "active" : ""}`} onClick={() => setTab("quiz")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>
            Quiz
          </button>
          <button className={`nav-btn ${tab === "dashboard" ? "active" : ""}`} onClick={() => setTab("dashboard")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            Dashboard
          </button>
          <button className={`nav-btn ${tab === "curriculum" ? "active" : ""}`} onClick={() => setTab("curriculum")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 6h16M4 12h16M4 18h10"/></svg>
            Curriculum
          </button>
        </nav>
      </div>
    </>
  );
}
