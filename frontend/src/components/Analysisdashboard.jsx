import React from "react";
import {
  Home, UploadCloud, History, Calendar, Bot, TrendingUp, Trophy,
  User, Settings, Download, Share2, Star, AlertTriangle, Activity,
  Play, Maximize2, ChevronDown, Bell, Target, ArrowLeft, Copy,
} from "lucide-react";
import { getSavedUser } from "../services/authService";

/**
 * AnalysisDashboard
 * ------------------
 * Post-login analysis screen for CricketAI, restyled to share the
 * landing page's identity (deep navy, aged-gold accent, serif display
 * type, hand-drawn pulse line) while keeping a muted violet accent
 * for anything "AI Coach" — a small nod to the original dashboard.
 *
 * Drop-in usage:
 *   <AnalysisDashboard data={...} />
 * All content is passed as props with sensible defaults below, so it
 * renders standalone for preview and can be wired to your API later.
 */

const savedUser = getSavedUser();

const defaultData = {
  user: {
    name: savedUser?.name || "Player",
    initials:
      savedUser?.name
        ?.split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase() || "P",
  },
  analysis: {
    title: "Bowling Analysis",
    status: "COMPLETE",
    note: "Local bowling analysis completed successfully.",
    date: "20 Jul 2026, 09:38 PM",
    id: "6a5e45b712b041f911adda4e",
  },
  score: { value: 58, label: "Intermediate", confidence: 55 },
  strengths: ["Consistent bowling action"],
  areas: ["Improve rhythm and follow-through"],
  drills: ["Run-up drill", "Target bowling drill"],
  metrics: [
    { label: "Run-up", value: 32 },
    { label: "Balance", value: 100 },
    { label: "Release Point", value: 26 },
    { label: "Bowling Arm", value: 76 },
    { label: "Hip Rotation", value: 50 },
    { label: "Follow Through", value: 68 },
  ],
  coachFeedback:
    "Your bowling action is developing well. Focus on improving your run-up rhythm and release point to become more consistent.",
  coachQuote:
    "Keep practicing regularly. Consistent bowling drills will improve your accuracy, rhythm, and overall effectiveness.",
};

const navItems = [
  { icon: Home, label: "Dashboard", active: true },
  { icon: UploadCloud, label: "Upload Video" },
  { icon: History, label: "Analysis History" },
  { icon: Calendar, label: "Practice Plan" },
  { icon: Bot, label: "AI Coach", badge: "NEW" },
  { icon: TrendingUp, label: "Progress" },
  { icon: Trophy, label: "Leaderboard" },
  { icon: User, label: "Profile" },
  { icon: Settings, label: "Settings" },
];

function metricTone(value) {
  if (value >= 70) return "var(--green)";
  if (value >= 45) return "var(--gold)";
  return "var(--rust)";
}

function PulseLine({ width = 96, height = 20, stroke = "var(--rust)" }) {
  return (
    <svg width={width} height={height} viewBox="0 0 96 20" fill="none" aria-hidden="true">
      <path
        d="M0 10 H26 L31 3 L37 17 L42 8 L47 12 L52 6 L58 10 H96"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ScoreRing({ value, label, confidence }) {
  const r = 72;
  const c = 2 * Math.PI * r;
  const pct = Math.min(Math.max(value, 0), 100) / 100;
  return (
    <div className="score-ring">
      <svg viewBox="0 0 180 180" width="180" height="180">
        <circle cx="90" cy="90" r={r} stroke="var(--track)" strokeWidth="12" fill="none" />
        <circle
          cx="90" cy="90" r={r}
          stroke="url(#scoreGrad)"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c * pct} ${c}`}
          transform="rotate(-90 90 90)"
        />
        <defs>
          <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--gold)" />
            <stop offset="100%" stopColor="var(--rust)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="score-ring-center">
        <span className="score-value">{value}<span className="score-max">/100</span></span>
        <span className="score-label">{label}</span>
      </div>
      <div className="confidence-pill">
        <Activity size={13} /> Confidence: {confidence}%
      </div>
    </div>
  );
}

export default function AnalysisDashboard({ data = {} }) {

  const defaultData = {
  user: {
    name: "Player",
    initials: "P",
  },
    ...defaultData,
    ...data,
    user: {
      name:
        savedUser?.name ||
        data?.user?.name ||
        "Player",

      initials:
        savedUser?.name
          ?.split(" ")
          .map((word) => word[0])
          .join("")
          .toUpperCase() ||
        data?.user?.initials ||
        "P",
    },
  };

  return (
  <div className="cai-app">
    <style>{`{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600;700&display=swap');

        .cai-app {
          --bg: #0a0e17;
          --surface: #121828;
          --surface-2: #161e33;
          --border: rgba(244,241,234,0.08);
          --border-strong: rgba(244,241,234,0.16);
          --cream: #f4f1ea;
          --muted: #8b93a7;
          --gold: #d6a24a;
          --gold-dim: rgba(214,162,74,0.15);
          --violet: #8a7cf0;
          --violet-dim: rgba(138,124,240,0.14);
          --rust: #e2604a;
          --rust-dim: rgba(226,96,74,0.15);
          --green: #57c98a;
          --green-dim: rgba(87,201,138,0.15);
          --track: rgba(244,241,234,0.08);

          font-family: 'Inter', sans-serif;
          color: var(--cream);
          background: var(--bg);
          min-height: 100vh;
          display: flex;
          font-size: 14px;
        }
        .cai-app * { box-sizing: border-box; }
        .cai-app h1, .cai-app h2, .cai-app .display {
          font-family: 'Playfair Display', serif;
        }

        /* Sidebar */
        .sidebar {
          width: 244px;
          flex-shrink: 0;
          background: #0c111c;
          border-right: 1px solid var(--border);
          padding: 22px 16px;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }
        .brand { display: flex; align-items: center; gap: 10px; padding: 0 8px; }
        .brand-mark {
          width: 34px; height: 34px; border-radius: 8px;
          background: linear-gradient(135deg, var(--gold), var(--rust));
          display: flex; align-items: center; justify-content: center;
          font-family: 'Playfair Display', serif; font-weight: 700; color: #0a0e17;
        }
        .brand-name { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 700; }
        .brand-sub { font-size: 11px; color: var(--muted); }

        .nav { display: flex; flex-direction: column; gap: 2px; }
        .nav-item {
          display: flex; align-items: center; gap: 11px;
          padding: 9px 12px; border-radius: 8px;
          color: var(--muted); font-size: 13.5px; font-weight: 500;
          cursor: pointer; transition: background .15s, color .15s;
        }
        .nav-item:hover { background: var(--surface); color: var(--cream); }
        .nav-item.active {
          background: var(--gold-dim);
          color: var(--gold);
        }
        .nav-badge {
          margin-left: auto; font-size: 9.5px; font-weight: 700;
          background: var(--violet-dim); color: var(--violet);
          padding: 2px 6px; border-radius: 20px; letter-spacing: .03em;
        }

        .upgrade-card {
          margin-top: auto;
          border: 1px solid var(--border-strong);
          border-radius: 12px;
          padding: 14px;
          background: linear-gradient(160deg, var(--surface), var(--surface-2));
        }
        .upgrade-card p { font-size: 12px; color: var(--muted); margin: 4px 0 10px; line-height: 1.5; }
        .upgrade-title { display:flex; align-items:center; gap:6px; font-weight:700; font-size: 13px; color: var(--gold); }
        .upgrade-btn {
          width: 100%; padding: 9px; border-radius: 8px; border: none;
          background: var(--gold); color: #1a1305; font-weight: 700; font-size: 12.5px;
          cursor: pointer;
        }

        /* Main */
        .main { flex: 1; min-width: 0; }
        .topbar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 32px; border-bottom: 1px solid var(--border);
        }
        .topbar-left { display: flex; align-items: flex-start; gap: 14px; }
        .back-btn {
          width: 34px; height: 34px; border-radius: 8px; border: 1px solid var(--border-strong);
          display: flex; align-items: center; justify-content: center; color: var(--muted);
          background: transparent;
        }
        .topbar h1 { font-size: 24px; margin: 0 0 4px; font-weight: 700; }
        .topbar-sub { color: var(--muted); font-size: 13px; }
        .topbar-actions { display: flex; align-items: center; gap: 10px; }
        .icon-btn {
          width: 36px; height: 36px; border-radius: 9px; border: 1px solid var(--border-strong);
          display: flex; align-items: center; justify-content: center; color: var(--muted);
          background: var(--surface); cursor: pointer; position: relative;
        }
        .dot { position: absolute; top: 6px; right: 7px; width: 6px; height: 6px; border-radius: 50%; background: var(--rust); }
        .btn {
          display: flex; align-items: center; gap: 7px; padding: 9px 14px;
          border-radius: 9px; font-size: 13px; font-weight: 600; cursor: pointer;
          border: 1px solid var(--border-strong); background: var(--surface); color: var(--cream);
        }
        .avatar {
          width: 34px; height: 34px; border-radius: 50%;
          background: var(--violet-dim); color: var(--violet);
          display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12.5px;
        }
        .user-chip { display: flex; align-items: center; gap: 8px; font-weight: 600; font-size: 13px; }

        .content { padding: 26px 32px 40px; display: flex; flex-direction: column; gap: 20px; }

        .grid { display: grid; grid-template-columns: 1.15fr 1fr 1.05fr; gap: 20px; align-items: stretch; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; }
        .grid-3 { display: grid; grid-template-columns: 1.4fr 1fr; gap: 20px; }

        .card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 20px;
        }
        .card-title { display: flex; align-items: center; gap: 9px; font-weight: 700; font-size: 14px; margin-bottom: 12px; }

        .analysis-card { display: flex; flex-direction: column; gap: 14px; }
        .analysis-head { display: flex; align-items: center; gap: 12px; }
        .analysis-icon {
          width: 46px; height: 46px; border-radius: 11px;
          background: var(--rust-dim); color: var(--rust);
          display: flex; align-items: center; justify-content: center;
        }
        .analysis-head h2 { font-size: 17px; margin: 0 0 2px; }
        .status-pill {
          font-size: 10.5px; font-weight: 700; letter-spacing: .04em;
          background: var(--green-dim); color: var(--green);
          padding: 3px 9px; border-radius: 20px; margin-left: 8px;
        }
        .analysis-note { color: var(--muted); font-size: 13px; }
        .meta-row { display: flex; gap: 22px; font-size: 12.5px; color: var(--muted); border-top: 1px solid var(--border); padding-top: 14px; }
        .meta-row b { color: var(--cream); font-weight: 600; }

        .score-ring { display: flex; flex-direction: column; align-items: center; gap: 12px; position: relative; }
        .score-ring-center { position: absolute; top: 46px; display: flex; flex-direction: column; align-items: center; }
        .score-value { font-family: 'Playfair Display', serif; font-size: 34px; font-weight: 700; }
        .score-max { font-family: 'Inter', sans-serif; font-size: 14px; color: var(--muted); font-weight: 500; }
        .score-label { color: var(--gold); font-weight: 600; font-size: 13px; margin-top: 2px; }
        .confidence-pill {
          display: flex; align-items: center; gap: 6px;
          font-size: 11.5px; color: var(--muted);
          background: var(--surface-2); padding: 5px 10px; border-radius: 20px;
        }

        .metric-row { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
        .metric-row:last-child { margin-bottom: 0; }
        .metric-label { display: flex; align-items: center; gap: 8px; width: 118px; font-size: 12.5px; color: var(--muted); flex-shrink: 0; }
        .metric-track { flex: 1; height: 6px; border-radius: 4px; background: var(--track); overflow: hidden; }
        .metric-fill { height: 100%; border-radius: 4px; }
        .metric-value { width: 34px; text-align: right; font-size: 12.5px; font-weight: 600; color: var(--muted); }

        .pill-list { display: flex; flex-direction: column; gap: 9px; }
        .pill-item { display: flex; align-items: flex-start; gap: 8px; font-size: 12.5px; color: var(--cream); line-height: 1.4; }
        .pill-item svg { flex-shrink: 0; margin-top: 1px; }

        .coach-card { display: flex; gap: 18px; }
        .coach-avatar {
          width: 76px; height: 76px; border-radius: 16px; flex-shrink: 0;
          background: linear-gradient(160deg, var(--violet-dim), var(--surface-2));
          display: flex; align-items: center; justify-content: center; color: var(--violet);
          border: 1px solid var(--border-strong);
        }
        .coach-name { text-align: center; font-size: 11.5px; color: var(--muted); margin-top: 6px; }
        .coach-body { flex: 1; }
        .coach-level { font-size: 13px; color: var(--muted); margin-bottom: 6px; }
        .coach-level b { color: var(--gold); }
        .coach-feedback { font-size: 13.5px; line-height: 1.6; color: var(--cream); margin-bottom: 16px; }
        .coach-cols { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        .coach-col-title { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; margin-bottom: 8px; }
        .quote-bar {
          border-left: 3px solid var(--gold);
          background: var(--gold-dim);
          padding: 12px 14px; border-radius: 0 10px 10px 0;
          font-size: 12.5px; color: var(--cream); font-style: italic; line-height: 1.5;
          position: relative;
        }

        .video-card { display: flex; flex-direction: column; gap: 14px; }
        .video-frame {
          border-radius: 12px; aspect-ratio: 16/10;
          background:
            radial-gradient(circle at 30% 20%, rgba(214,162,74,.18), transparent 55%),
            linear-gradient(160deg, #1a2136, #0c111c);
          border: 1px solid var(--border-strong);
          display: flex; align-items: center; justify-content: center;
          position: relative;
        }
        .play-btn {
          width: 54px; height: 54px; border-radius: 50%;
          background: rgba(244,241,234,0.12);
          backdrop-filter: blur(4px);
          border: 1px solid var(--border-strong);
          display: flex; align-items: center; justify-content: center; color: var(--cream);
        }
        .video-progress { display: flex; align-items: center; gap: 10px; font-size: 11px; color: var(--muted); }
        .video-track { flex: 1; height: 4px; border-radius: 4px; background: var(--track); position: relative; }
        .video-track::after { content: ''; position: absolute; left:0; top:0; bottom:0; width: 25%; background: var(--gold); border-radius: 4px; }
        .video-actions { display: flex; gap: 10px; }
        .video-actions .btn { flex: 1; justify-content: center; }

        .section-divider { display: flex; align-items: center; gap: 10px; margin: 2px 0 -6px; color: var(--muted); }
      `}</style>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">C</div>
          <div>
            <div className="brand-name">CricketAI</div>
            <div className="brand-sub">Smart Cricket Coach</div>
          </div>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <div key={item.label} className={`nav-item ${item.active ? "active" : ""}`}>
              <item.icon size={17} />
              <span>{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          ))}
        </nav>

        <div className="upgrade-card">
          <div className="upgrade-title"><Star size={14} /> Upgrade to Premium</div>
          <p>Unlock advanced analytics, AI coach & more.</p>
          <button className="upgrade-btn">Upgrade Now</button>
        </div>
      </aside>

      {/* Main */}
      <div className="main">
        <div className="topbar">
          <div className="topbar-left">
            <button className="back-btn"><ArrowLeft size={16} /></button>
            <div>
              <h1 className="display">Analysis Details</h1>
              <div className="topbar-sub">Complete breakdown of your performance</div>
            </div>
          </div>
          <div className="topbar-actions">
            <button className="btn"><Download size={15} /> Download Report</button>
            <button className="btn"><Share2 size={15} /> Share</button>
            <button className="icon-btn"><Bell size={16} /><span className="dot" /></button>
            <div className="user-chip">
              <div className="avatar">{d.user.initials}</div>
              {d.user.name}
              <ChevronDown size={14} color="var(--muted)" />
            </div>
          </div>
        </div>

        <div className="content">
          <div className="grid">
            {/* Analysis summary */}
            <div className="card analysis-card">
              <div className="analysis-head">
                <div className="analysis-icon"><Target size={20} /></div>
                <div>
                  <h2 className="display">
                    {d.analysis.title}
                    <span className="status-pill">{d.analysis.status}</span>
                  </h2>
                </div>
              </div>
              <div className="analysis-note">{d.analysis.note}</div>
              <div className="meta-row">
                <span><Calendar size={13} style={{ marginRight: 5, verticalAlign: -2 }} />{d.analysis.date}</span>
                <span>ID: <b>{d.analysis.id.slice(0, 16)}…</b> <Copy size={12} style={{ verticalAlign: -1 }} /></span>
              </div>
            </div>

            {/* Score */}
            <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div className="card-title" style={{ letterSpacing: ".05em", color: "var(--muted)", fontSize: 11 }}>OVERALL SCORE</div>
              <ScoreRing value={d.score.value} label={d.score.label} confidence={d.score.confidence} />
            </div>

            {/* Metrics */}
            <div className="card">
              <div className="card-title"><Activity size={16} color="var(--violet)" /> Performance Metrics</div>
              {d.metrics.map((m) => (
                <div className="metric-row" key={m.label}>
                  <div className="metric-label">{m.label}</div>
                  <div className="metric-track">
                    <div className="metric-fill" style={{ width: `${m.value}%`, background: metricTone(m.value) }} />
                  </div>
                  <div className="metric-value">{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-2">
            <div className="card">
              <div className="card-title"><Star size={15} color="var(--green)" /> Strengths</div>
              <div className="pill-list">
                {d.strengths.map((s) => (
                  <div className="pill-item" key={s}><Star size={13} color="var(--green)" /> {s}</div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-title"><AlertTriangle size={15} color="var(--rust)" /> Areas to Improve</div>
              <div className="pill-list">
                {d.areas.map((a) => (
                  <div className="pill-item" key={a}><AlertTriangle size={13} color="var(--rust)" /> {a}</div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-title"><Bot size={15} color="var(--violet)" /> Recommended Drills</div>
              <div className="pill-list">
                {d.drills.map((dr) => (
                  <div className="pill-item" key={dr}><Play size={12} color="var(--violet)" /> {dr}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid-3">
            <div className="card coach-card">
              <div>
                <div className="coach-avatar"><Bot size={30} /></div>
                <div className="coach-name">AI Coach<br />CricketAI</div>
              </div>
              <div className="coach-body">
                <div className="section-divider"><PulseLine width={72} height={14} /></div>
                <div className="coach-level">Performance Level: <b>{d.score.label}</b></div>
                <div className="coach-feedback">{d.coachFeedback}</div>
                <div className="coach-cols">
                  <div>
                    <div className="coach-col-title" style={{ color: "var(--green)" }}><Star size={12} /> Strengths</div>
                    {d.strengths.map((s) => <div key={s} className="pill-item" style={{ fontSize: 12 }}>• {s}</div>)}
                  </div>
                  <div>
                    <div className="coach-col-title" style={{ color: "var(--rust)" }}><AlertTriangle size={12} /> Areas to Improve</div>
                    {d.areas.map((a) => <div key={a} className="pill-item" style={{ fontSize: 12 }}>• {a}</div>)}
                  </div>
                  <div>
                    <div className="coach-col-title" style={{ color: "var(--violet)" }}><Bot size={12} /> Recommended Drills</div>
                    {d.drills.map((dr) => <div key={dr} className="pill-item" style={{ fontSize: 12 }}>• {dr}</div>)}
                  </div>
                </div>
                <div className="quote-bar">“{d.coachQuote}”</div>
              </div>
            </div>

            <div className="card video-card">
              <div className="card-title"><Play size={15} color="var(--gold)" /> Video Preview</div>
              <div className="video-frame">
                <div className="play-btn"><Play size={22} fill="var(--cream)" /></div>
              </div>
              <div className="video-progress">
                <span>00:03</span>
                <div className="video-track" />
                <span>00:12</span>
              </div>
              <div className="video-actions">
                <button className="btn"><Play size={14} /> Play</button>
                <button className="btn"><Maximize2 size={14} /> Fullscreen</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

