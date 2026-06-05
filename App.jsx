import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ndyhcevgxzlqqoiuqznx.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5keWhjZXZneHpscXFvaXVxem54Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1NzQzMTcsImV4cCI6MjA5NjE1MDMxN30.bh-mbaoz7fr5iapYiqCkEViM1c4UTlbkC6ViyfbWI64";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ── Styles ─────────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --accent: #A89078;
    --accent-light: #C8B49A;
    --bg: #FAFAF8;
    --bg-2: #FFFFFF;
    --bg-3: #F2F0EC;
    --border: #E4E0D8;
    --text: #2A2620;
    --text-muted: #9A948A;
    --error: #C97A6A;
    --success: #7AAF8F;
    --sage: #B8C4B0;
    --blush: #E8D8D0;
    --stone: #D4CEC6;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Jost', sans-serif;
    font-weight: 300;
    min-height: 100vh;
    overflow-x: hidden;
  }

  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* ── Nav ── */
  .nav {
    padding: 1.4rem 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    background: rgba(250,250,248,0.96);
    backdrop-filter: blur(12px);
    z-index: 100;
  }

  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.6rem;
    font-weight: 400;
    color: var(--text);
    letter-spacing: 0.06em;
    font-style: italic;
  }

  .nav-links { display: flex; gap: 1.2rem; align-items: center; }

  .nav-btn {
    background: none;
    border: 1px solid var(--border);
    color: var(--text-muted);
    padding: 0.5rem 1.2rem;
    font-family: 'Jost', sans-serif;
    font-size: 0.78rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }

  .nav-btn:hover { border-color: var(--accent); color: var(--accent); }
  .nav-btn.primary { background: var(--text); color: var(--bg); border-color: var(--text); }
  .nav-btn.primary:hover { background: var(--accent); border-color: var(--accent); }

  /* ── Landing ── */
  .landing {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 5rem 2rem;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .landing::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 70% 50% at 50% 30%, rgba(184,196,176,0.18) 0%, rgba(232,216,208,0.12) 50%, transparent 80%);
    pointer-events: none;
  }

  .landing-eyebrow {
    font-size: 0.72rem;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 1.8rem;
  }

  .landing-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.8rem, 7vw, 5.5rem);
    font-weight: 300;
    line-height: 1.08;
    margin-bottom: 1.8rem;
    color: var(--text);
  }

  .landing-title em {
    font-style: italic;
    color: var(--accent);
  }

  .landing-sub {
    font-size: 0.98rem;
    color: var(--text-muted);
    max-width: 440px;
    line-height: 1.8;
    margin-bottom: 3rem;
  }

  .landing-actions { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }

  .btn {
    padding: 0.85rem 2.2rem;
    font-family: 'Jost', sans-serif;
    font-size: 0.8rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.22s;
    border: none;
  }

  .btn-gold {
    background: var(--text);
    color: var(--bg);
  }
  .btn-gold:hover { background: var(--accent); transform: translateY(-1px); }

  .btn-outline {
    background: transparent;
    border: 1px solid var(--border);
    color: var(--text-muted);
  }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); }

  .landing-divider {
    width: 1px;
    height: 70px;
    background: linear-gradient(to bottom, transparent, var(--stone), transparent);
    margin: 3rem auto 0;
  }

  /* ── Auth Modal ── */
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(42,38,32,0.4);
    backdrop-filter: blur(6px);
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
  }

  .modal {
    background: var(--bg-2);
    border: 1px solid var(--border);
    width: 100%;
    max-width: 440px;
    padding: 2.5rem;
    position: relative;
    box-shadow: 0 8px 40px rgba(42,38,32,0.08);
  }

  .modal-close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    color: var(--text-muted);
    font-size: 1.1rem;
    cursor: pointer;
    padding: 0.25rem 0.5rem;
  }
  .modal-close:hover { color: var(--text); }

  .modal-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2rem;
    font-weight: 300;
    margin-bottom: 0.4rem;
    color: var(--text);
  }

  .modal-sub {
    font-size: 0.85rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
    line-height: 1.6;
  }

  /* ── Forms ── */
  .field { margin-bottom: 1.2rem; }

  .field label {
    display: block;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--text-muted);
    margin-bottom: 0.5rem;
  }

  .field input, .field select, .field textarea {
    width: 100%;
    background: var(--bg-3);
    border: 1px solid var(--border);
    color: var(--text);
    padding: 0.75rem 1rem;
    font-family: 'Jost', sans-serif;
    font-size: 0.9rem;
    font-weight: 300;
    outline: none;
    transition: border-color 0.2s;
    appearance: none;
  }

  .field input:focus, .field select:focus, .field textarea:focus {
    border-color: var(--accent);
    background: var(--bg-2);
  }

  .field select option { background: var(--bg-2); }
  .field textarea { resize: vertical; min-height: 80px; }
  .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

  .form-error {
    background: rgba(201,122,106,0.08);
    border: 1px solid rgba(201,122,106,0.25);
    color: var(--error);
    padding: 0.75rem 1rem;
    font-size: 0.85rem;
    margin-bottom: 1rem;
  }

  .form-success {
    background: rgba(122,175,143,0.08);
    border: 1px solid rgba(122,175,143,0.25);
    color: var(--success);
    padding: 0.75rem 1rem;
    font-size: 0.85rem;
    margin-bottom: 1rem;
  }

  .form-actions { margin-top: 1.5rem; }
  .btn-full { width: 100%; padding: 0.9rem; }

  .form-switch {
    text-align: center;
    margin-top: 1.2rem;
    font-size: 0.82rem;
    color: var(--text-muted);
  }

  .form-switch button {
    background: none;
    border: none;
    color: var(--accent);
    cursor: pointer;
    font-family: 'Jost', sans-serif;
    font-size: 0.82rem;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  /* ── Registration Steps ── */
  .register-page {
    flex: 1;
    padding: 3rem 1.5rem;
    max-width: 680px;
    margin: 0 auto;
    width: 100%;
  }

  .step-indicator {
    display: flex;
    align-items: center;
    gap: 0;
    margin-bottom: 2.5rem;
  }

  .step-dot {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
    color: var(--text-muted);
    flex-shrink: 0;
    transition: all 0.3s;
  }

  .step-dot.active { border-color: var(--accent); color: var(--accent); }
  .step-dot.done { background: var(--accent); border-color: var(--accent); color: white; }

  .step-line { flex: 1; height: 1px; background: var(--border); }
  .step-line.done { background: var(--accent-light); }

  .page-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2.2rem;
    font-weight: 300;
    color: var(--text);
    margin-bottom: 0.4rem;
  }

  .page-sub {
    font-size: 0.88rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
    line-height: 1.6;
  }

  .card {
    background: var(--bg-2);
    border: 1px solid var(--border);
    padding: 2rem;
    margin-bottom: 1.5rem;
  }

  .card-title {
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 1.5rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  /* ── Questionnaire ── */
  .q-page {
    flex: 1;
    padding: 2rem 1.5rem;
    max-width: 680px;
    margin: 0 auto;
    width: 100%;
  }

  .q-progress-bar {
    width: 100%;
    height: 2px;
    background: var(--border);
    margin-bottom: 2.5rem;
  }

  .q-progress-fill {
    height: 100%;
    background: var(--accent);
    transition: width 0.4s ease;
  }

  .q-progress-label {
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    color: var(--text-muted);
    text-transform: uppercase;
    margin-bottom: 0.5rem;
  }

  .q-section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.7rem;
    font-weight: 300;
    color: var(--text);
    margin-bottom: 0.3rem;
    font-style: italic;
  }

  .q-section-sub {
    font-size: 0.82rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
  }

  .question-block {
    margin-bottom: 2rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border);
  }

  .question-block:last-child { border-bottom: none; }

  .q-number {
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    color: var(--accent);
    text-transform: uppercase;
    margin-bottom: 0.5rem;
    opacity: 0.8;
  }

  .q-text {
    font-size: 1rem;
    color: var(--text);
    margin-bottom: 1.2rem;
    line-height: 1.6;
  }

  /* Radio options */
  .options-list { display: flex; flex-direction: column; gap: 0.4rem; }

  .option-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.7rem 1rem;
    border: 1px solid var(--border);
    cursor: pointer;
    transition: all 0.18s;
    background: transparent;
    text-align: left;
    color: var(--text);
    font-family: 'Jost', sans-serif;
    font-size: 0.88rem;
    font-weight: 300;
    width: 100%;
  }

  .option-item:hover { border-color: var(--accent-light); background: rgba(168,144,120,0.04); }

  .option-item.selected {
    border-color: var(--accent);
    background: rgba(168,144,120,0.07);
  }

  .option-circle {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 1px solid var(--stone);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.18s;
  }

  .option-item.selected .option-circle {
    border-color: var(--accent);
    background: var(--accent);
  }

  .option-circle-inner {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: white;
  }

  /* Scale */
  .scale-container { display: flex; flex-direction: column; gap: 0.35rem; }

  .scale-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    cursor: pointer;
    padding: 0.5rem 0.75rem;
    transition: all 0.15s;
    border: 1px solid transparent;
  }

  .scale-item:hover { border-color: var(--border); background: var(--bg-3); }
  .scale-item.selected { border-color: var(--accent-light); background: rgba(168,144,120,0.06); }

  .scale-num {
    width: 28px;
    height: 28px;
    border: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.82rem;
    color: var(--text-muted);
    flex-shrink: 0;
    transition: all 0.15s;
  }

  .scale-item.selected .scale-num {
    border-color: var(--accent);
    background: var(--accent);
    color: white;
  }

  .scale-label { font-size: 0.78rem; color: var(--text-muted); font-style: italic; }

  /* Rank */
  .rank-list { display: flex; flex-direction: column; gap: 0.4rem; }

  .rank-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 1rem;
    background: var(--bg-3);
    border: 1px solid var(--border);
  }

  .rank-badge {
    width: 26px;
    height: 26px;
    background: var(--blush);
    border: 1px solid var(--stone);
    color: var(--accent);
    font-size: 0.72rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .rank-text { font-size: 0.88rem; flex: 1; color: var(--text); }

  .rank-arrows { display: flex; flex-direction: column; gap: 2px; }

  .rank-arrow {
    background: none;
    border: 1px solid var(--border);
    color: var(--text-muted);
    width: 22px;
    height: 18px;
    cursor: pointer;
    font-size: 0.6rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s;
  }

  .rank-arrow:hover { border-color: var(--accent); color: var(--accent); }

  /* Nav between question sections */
  .q-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 2.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border);
  }

  .btn-back {
    background: none;
    border: 1px solid var(--border);
    color: var(--text-muted);
    padding: 0.7rem 1.5rem;
    font-family: 'Jost', sans-serif;
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-back:hover { border-color: var(--accent); color: var(--accent); }

  /* ── Dashboard / Pending ── */
  .dashboard {
    flex: 1;
    padding: 3rem 1.5rem;
    max-width: 680px;
    margin: 0 auto;
    width: 100%;
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.4rem 1rem;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    margin-bottom: 1.5rem;
  }

  .status-badge.pending {
    background: rgba(184,196,176,0.15);
    border: 1px solid var(--sage);
    color: #7A9670;
  }

  .status-badge.approved {
    background: rgba(122,175,143,0.08);
    border: 1px solid rgba(122,175,143,0.4);
    color: var(--success);
  }

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  .match-card {
    background: var(--bg-2);
    border: 1px solid var(--border);
    padding: 1.5rem;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }

  .match-avatar {
    width: 56px;
    height: 56px;
    background: var(--blush);
    border: 1px solid var(--stone);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.4rem;
    color: var(--accent);
    flex-shrink: 0;
    overflow: hidden;
  }

  .match-avatar img { width: 100%; height: 100%; object-fit: cover; }
  .match-info { flex: 1; }

  .match-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.3rem;
    font-weight: 400;
    color: var(--text);
    margin-bottom: 0.2rem;
  }

  .match-meta { font-size: 0.8rem; color: var(--text-muted); }
  .match-score { text-align: right; flex-shrink: 0; }

  .score-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2rem;
    color: var(--accent);
    line-height: 1;
  }

  .score-label {
    font-size: 0.65rem;
    letter-spacing: 0.15em;
    color: var(--text-muted);
    text-transform: uppercase;
  }

  /* ── Loading ── */
  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    min-height: 300px;
    flex-direction: column;
    gap: 1rem;
    color: var(--text-muted);
    font-size: 0.85rem;
    letter-spacing: 0.1em;
  }

  .spinner {
    width: 28px;
    height: 28px;
    border: 1px solid var(--border);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .gold { color: var(--accent); }
  .muted { color: var(--text-muted); }
`;

// ── Questions Data ──────────────────────────────────────────────────────────────
const SECTIONS = [
  {
    title: "Life, Home & Future",
    subtitle: "Your expectations around where and how you want to build your life.",
    questions: [
      { id: 1, type: "radio", text: "After marriage, where would you ideally want to live?", options: ["Independently, away from both families","Independently, but close to family","With my own family","With my spouse's family","No preference"] },
      { id: 2, type: "scale", text: "How strongly do you feel about living independently after marriage?", lo: "No preference at all", hi: "Very strongly" },
      { id: 3, type: "radio", text: "If your spouse needed to relocate for work or family, what would you do?", options: ["Relocate without hesitation","Relocate if we discussed and agreed","Prefer not to but would consider it","This would be very difficult for me"] },
      { id: 4, type: "radio", text: "How do you feel about a spouse living apart temporarily?", options: ["Completely fine","Fine for short periods only","Would find it very hard","Not acceptable to me"] },
      { id: 5, type: "scale", text: "How much does the size or style of the home matter to you?", lo: "Not at all", hi: "A great deal" },
      { id: 6, type: "radio", text: "Which best describes your ideal home environment?", options: ["Busy and social — people often visit","Balanced — some guests, mostly private","Calm and private — rarely have visitors","Flexible depending on mood"] },
      { id: 7, type: "radio", text: "How do you feel about hosting family or guests regularly?", options: ["Love it — the more the merrier","Enjoy it occasionally","Prefer it to be rare","Rather keep the home private"] },
      { id: 8, type: "radio", text: "When it comes to household responsibilities, you believe:", options: ["They should be shared equally","Divided based on who works more","The wife manages the home primarily","Whoever has capacity takes the lead"] },
      { id: 9, type: "scale", text: "How tidy and organised do you need your home to be?", lo: "Quite relaxed about it", hi: "Very important to me" },
      { id: 10, type: "radio", text: "How do you feel about pets in the home?", options: ["Love them — I want pets","Fine with it","Would prefer not to","Not acceptable to me"] },
      { id: 11, type: "radio", text: "What are your intentions around work after marriage?", options: ["Continue full time","Continue part time","Stop once we have children","Focus on the home from the start","Not yet decided"] },
      { id: 12, type: "radio", text: "How do you feel about a wife working after children arrive?", options: ["Fully supportive","Fine with part-time","Prefer she focuses on the home","Depends on the situation"] },
      { id: 13, type: "scale", text: "How ambitious are you about your own career or personal goals?", lo: "Not very ambitious", hi: "Extremely driven" },
      { id: 14, type: "radio", text: "If your spouse's career required significant travel or long hours, how would you feel?", options: ["Fully supportive","Supportive with clear boundaries","Would find it difficult","This would be a major concern"] },
      { id: 15, type: "radio", text: "How do you approach further education or self-development?", options: ["Actively pursuing it","Open to it in the future","Not a priority right now","Not something I am interested in"] },
      { id: 16, type: "radio", text: "When it comes to finances in a marriage, you believe:", options: ["The husband should be the main provider","Both should contribute equally","The higher earner contributes more","Decided based on circumstances"] },
      { id: 17, type: "scale", text: "How much does your spouse's financial stability matter to you before marriage?", lo: "Not a factor", hi: "Very important" },
      { id: 18, type: "radio", text: "How would you prefer to manage money as a couple?", options: ["Fully shared — joint accounts and decisions","Separate finances with shared expenses","One person manages everything","To be decided together"] },
      { id: 19, type: "scale", text: "How comfortable are you with the idea of debt in a marriage?", lo: "Very uncomfortable", hi: "Completely fine" },
      { id: 20, type: "radio", text: "How do you approach financial planning and saving?", options: ["Very important — I plan carefully","I try to save but am not rigid","I live more in the present","I find it difficult to manage"] },
      { id: 21, type: "radio", text: "Do you want children?", options: ["Yes, definitely","Open to it","Unsure","No"] },
      { id: 22, type: "scale", text: "How soon after marriage would you want to start a family?", lo: "Not for many years", hi: "As soon as possible" },
      { id: 23, type: "radio", text: "How many children would you ideally like?", options: ["1–2","3–4","5 or more","Open to however many","None"] },
      { id: 24, type: "radio", text: "What parenting style resonates most with you?", options: ["Structured with clear rules","Warm and nurturing with gentle guidance","Child-led and flexible","A balance of all"] },
      { id: 25, type: "rank", text: "What matters most in raising children?", items: ["Faith and Islamic upbringing","Emotional wellbeing","Academic achievement","Cultural identity","Independence and resilience"] },
      { id: 26, type: "radio", text: "How do you feel about sending children to Islamic school?", options: ["Very important to me","Preferred if a good option exists","Open to either","Mainstream school is fine"] },
      { id: 27, type: "radio", text: "How much involvement do you want from grandparents in raising children?", options: ["Very involved","Involved with clear limits","Occasional only","Prefer to raise them independently"] },
      { id: 28, type: "radio", text: "How do you feel about screen time and technology for young children?", options: ["Strict limits from a young age","Some limits but fairly flexible","Not something I would restrict much","No restrictions"] },
      { id: 29, type: "radio", text: "If you and your spouse disagreed on how to raise a child, how would you handle it?", options: ["Discuss until we reach agreement","Consult a trusted third party","One of us would take the lead","It would be very difficult to navigate"] },
      { id: 30, type: "scale", text: "How important is it that your spouse has similar views on parenting to you?", lo: "Not important", hi: "Very important" },
    ]
  },
  {
    title: "Faith & Values",
    subtitle: "Your relationship with faith, religion, and what you hold most dear.",
    questions: [
      { id: 31, type: "radio", text: "How consistently do you pray the five daily prayers?", options: ["All five, every day","Mostly, with occasional gaps","Some prayers most days","Occasionally","Not currently"] },
      { id: 32, type: "radio", text: "Do you fast during Ramadan?", options: ["Yes, the full month","Mostly","Partially","Rarely","No"] },
      { id: 33, type: "scale", text: "How much does Islam shape your daily choices and decisions?", lo: "Rarely influences me", hi: "Guides everything I do" },
      { id: 34, type: "radio", text: "How would you describe your relationship with your faith?", options: ["Traditional and observant","Moderate and balanced","More cultural than practising","Still finding my way","Prefer not to label it"] },
      { id: 35, type: "radio", text: "How important is it that your spouse practises at a similar level to you?", options: ["Very important","Somewhat important","I care more about sincerity than level","Not a priority"] },
      { id: 36, type: "radio", text: "Would you be comfortable if your spouse's level of practice changed over time?", options: ["Yes — faith journeys evolve","Yes, if we grew together","Only if they grew more practising","I would find that difficult"] },
      { id: 37, type: "radio", text: "How important is it that Islamic values guide how you resolve conflict as a couple?", options: ["Essential","Important but not rigid","Preferred","Not a priority"] },
      { id: 38, type: "scale", text: "How much does regular Quran recitation or Islamic learning matter to you as a household practice?", lo: "Not important", hi: "Very important" },
      { id: 39, type: "radio", text: "How do you feel about celebrating non-Islamic occasions?", options: ["I participate fully","In a limited way","I prefer not to","I do not participate at all"] },
      { id: 40, type: "radio", text: "What is your approach to halal food?", options: ["Non-negotiable — always halal","I try but am flexible","Halal at home, less strict outside","I do not follow this strictly"] },
      { id: 41, type: "radio", text: "What is your view on gender mixing socially?", options: ["I avoid it","Cautious and limited","Comfortable in moderation","No restrictions"] },
      { id: 42, type: "radio", text: "What is your view on hijab?", options: ["It is required","I prefer it","It is entirely her choice","I have no view"] },
      { id: 43, type: "radio", text: "How do you feel about music in the home?", options: ["I avoid music entirely","Nasheed or similar only","Some music is fine","No restrictions"] },
      { id: 44, type: "scale", text: "How important is it that your spouse comes from a similar cultural background?", lo: "Not important", hi: "Very important" },
      { id: 45, type: "radio", text: "Are you open to marrying someone from a different culture?", options: ["Yes, fully","Open with some cultural alignment","Prefer someone from my culture","Same culture is very important"] },
      { id: 46, type: "scale", text: "How much do you want to maintain your cultural traditions within marriage?", lo: "Happy to adapt fully", hi: "Very important to preserve them" },
      { id: 47, type: "radio", text: "Would you want a common mother tongue with your spouse?", options: ["Very important","Nice but not essential","Not important at all"] },
      { id: 48, type: "radio", text: "How do you see extended family involvement in your married life?", options: ["Very involved — they are central","Involved with clear boundaries","Minimal involvement","I want our marriage to be private"] },
      { id: 49, type: "radio", text: "How would you handle a disagreement between your spouse and your family?", options: ["I would side with my spouse","I would mediate carefully","I would side with my family","Depends on who is right"] },
      { id: 50, type: "rank", text: "When considering a spouse, what matters most?", items: ["Deen and character","Family values and background","Cultural compatibility","Education and ambition","Emotional maturity"] },
      { id: 51, type: "radio", text: "How do you feel about the role of a wali (guardian) in the marriage process?", options: ["Very important — I expect this","Important but flexible","I understand it but am not strict","Not something I follow"] },
      { id: 52, type: "radio", text: "How do you approach the idea of mahr (dowry)?", options: ["Important and should be meaningful","Required but flexible on amount","I see it as a formality","I have not thought much about it"] },
      { id: 53, type: "radio", text: "How do you feel about seeking Islamic knowledge as a couple?", options: ["Very important — I want this","Would enjoy it occasionally","Happy to if my spouse wants to","Not something I am drawn to"] },
      { id: 54, type: "radio", text: "How do you feel about charity and giving (sadaqah)?", options: ["Very important — I give regularly","I give when I can","I would like to give more","Not a priority right now"] },
      { id: 55, type: "scale", text: "How important is it that your household has a clear Islamic identity?", lo: "Not very important", hi: "Extremely important" },
    ]
  },
  {
    title: "Personality & Character",
    subtitle: "Who you are, how you connect, and what you need in a partner.",
    questions: [
      { id: 56, type: "radio", text: "In social situations, you tend to:", options: ["Thrive — you love being around people","Enjoy it but need time to recover","Manage fine but prefer smaller groups","Find it draining — you prefer quiet"] },
      { id: 57, type: "scale", text: "How much does it matter that your spouse has a similar social personality?", lo: "Doesn't matter", hi: "Very important" },
      { id: 58, type: "radio", text: "After a hard day, you are most likely to:", options: ["Want quiet time alone","Talk it through with someone","Exercise or do something physical","Distract yourself","Turn to prayer or reflection"] },
      { id: 59, type: "radio", text: "When there is a disagreement, you tend to:", options: ["Address it straight away","Wait until you have processed it","Avoid it and hope it passes","Seek advice from someone you trust"] },
      { id: 60, type: "radio", text: "How comfortable are you expressing emotions to a partner?", options: ["Very comfortable","Comfortable but selective","I find it difficult but I try","I tend to keep things to myself"] },
      { id: 61, type: "scale", text: "How much do you value open, regular communication in a relationship?", lo: "Not very important", hi: "Absolutely essential" },
      { id: 62, type: "radio", text: "If a marriage was going through serious difficulties, would you seek outside help?", options: ["Yes — counselling, a scholar, or a trusted person","Possibly, depending on the issue","I would prefer to keep it between us","No"] },
      { id: 63, type: "radio", text: "When you make a mistake, you tend to:", options: ["Acknowledge it quickly and apologise","Reflect before addressing it","Find it difficult to admit fault","Wait for the other person to bring it up"] },
      { id: 64, type: "radio", text: "How do you cope with change or unexpected situations?", options: ["Adapt quickly and stay calm","Take time to adjust but manage","Find it quite unsettling","Struggle significantly"] },
      { id: 65, type: "scale", text: "How patient do you consider yourself to be?", lo: "Not very patient", hi: "Extremely patient" },
      { id: 66, type: "scale", text: "How important is a sense of humour in a partner?", lo: "Not a factor", hi: "Extremely important" },
      { id: 67, type: "radio", text: "How would you describe your general lifestyle pace?", options: ["Very busy and driven","Structured and balanced","Relaxed and homely","Spontaneous and flexible"] },
      { id: 68, type: "radio", text: "How do you tend to make big decisions?", options: ["Research and plan thoroughly","Weigh it up and go with gut instinct","Consult people I trust first","I tend to defer to the other person"] },
      { id: 69, type: "scale", text: "How important is physical affection and quality time to you in a relationship?", lo: "Not very important", hi: "Extremely important" },
      { id: 70, type: "radio", text: "When it comes to shared interests with a spouse:", options: ["We should have a lot in common","Some overlap is nice but not essential","Separate interests are fine","I have no preference"] },
      { id: 71, type: "radio", text: "How do you feel about personal space and time alone within a marriage?", options: ["Very important — I need it regularly","Nice occasionally","I don't need much","I prefer to spend most time together"] },
      { id: 72, type: "radio", text: "How do you tend to show care for the people you love?", options: ["Words — I express it openly","Acts — I do things for them","Quality time — I am present","Gifts","A mix of these"] },
      { id: 73, type: "radio", text: "What do you do when someone close to you is struggling?", options: ["Listen and offer emotional support","Try to fix or solve the problem","Give them space and check in later","Depends on the person and situation"] },
      { id: 74, type: "scale", text: "How much of a planner are you in daily life?", lo: "Very spontaneous", hi: "Very structured" },
      { id: 75, type: "radio", text: "How competitive are you?", options: ["Very — I like to push myself","Moderately — in the right situations","Not really — I prefer collaboration","Not at all"] },
      { id: 76, type: "radio", text: "When it comes to giving and receiving feedback:", options: ["I am direct and can take directness","I prefer honesty delivered gently","I find criticism difficult to receive","I avoid giving criticism where possible"] },
      { id: 77, type: "scale", text: "How emotionally sensitive would you say you are?", lo: "Not very sensitive", hi: "Very sensitive" },
      { id: 78, type: "radio", text: "How do you feel about discussing the future frequently with a spouse?", options: ["I love planning and talking about it","Enjoy it occasionally","Prefer to let things unfold","I find it anxiety-inducing"] },
      { id: 79, type: "radio", text: "Which best describes how you handle stress?", options: ["Stay calm and work through it","Need to vent before processing","Withdraw and deal with it internally","I find stress quite overwhelming"] },
      { id: 80, type: "rank", text: "Which qualities matter most to you in a spouse?", items: ["Kindness and empathy","Patience and calmness","Ambition and drive","Sense of humour","Emotional intelligence"] },
      { id: 81, type: "scale", text: "How important is intellectual depth and stimulating conversation to you in a partner?", lo: "Not a priority", hi: "Very important" },
      { id: 82, type: "scale", text: "How forgiving do you consider yourself to be?", lo: "I hold onto things", hi: "I forgive easily" },
      { id: 83, type: "radio", text: "How do you feel about your spouse having close friendships with people of the opposite gender?", options: ["Not comfortable with it","Fine with acquaintances, not close friends","Fine with clear boundaries","No issue at all"] },
      { id: 84, type: "radio", text: "How would you describe your relationship with your own family?", options: ["Very close — we speak and meet often","Close but with healthy boundaries","Cordial but not very involved","Distant or complicated"] },
      { id: 85, type: "radio", text: "How important is it to you that your spouse gets along well with your family?", options: ["Very important","Important but not essential","Nice but not a dealbreaker","Not important"] },
      { id: 86, type: "radio", text: "How do you generally feel about routine and structure in daily life?", options: ["I thrive with routine","I like some structure but need flexibility","I prefer to go with the flow","Routine feels restrictive to me"] },
      { id: 87, type: "radio", text: "How do you feel about your spouse having a strong, independent social life?", options: ["I fully encourage it","Supportive with some boundaries","I would find it difficult","I prefer we socialise mainly together"] },
      { id: 88, type: "radio", text: "How do you handle it when you feel neglected or unappreciated?", options: ["I bring it up calmly","I need time before I can address it","I tend to withdraw","I find it very difficult to handle"] },
      { id: 89, type: "radio", text: "Which best describes your view on personal growth within a marriage?", options: ["Grow together — fully intertwined","Support each other's individual growth","A healthy mix of both","I haven't thought much about this"] },
      { id: 90, type: "radio", text: "How important is it to you that your spouse respects your boundaries?", options: ["Absolutely essential","Very important","Somewhat important","I am quite flexible about this"] },
      { id: 91, type: "scale", text: "Overall, how much of an optimist are you?", lo: "I tend toward pessimism", hi: "Very optimistic" },
      { id: 92, type: "radio", text: "How do you feel about your spouse spending time on hobbies that don't involve you?", options: ["Fully supportive","Fine as long as we also have shared time","I would want to be included mostly","I would find it difficult"] },
      { id: 93, type: "scale", text: "How much does physical health and staying active matter to you in a lifestyle?", lo: "Not a priority", hi: "Very important to me" },
      { id: 94, type: "radio", text: "How do you feel about discussing finances openly with a spouse?", options: ["Completely open — no secrets","Open about most things","I find it uncomfortable","I prefer to keep some things private"] },
      { id: 95, type: "radio", text: "If your spouse wanted something you disagreed with, how would you typically respond?", options: ["Discuss until we find middle ground","Give in to keep the peace","Stand firm on my view","Seek advice from someone we both trust"] },
      { id: 96, type: "radio", text: "How do you feel about your spouse maintaining friendships with people you don't know well?", options: ["Completely fine","Fine as long as I meet them eventually","I would want to know who they spend time with","I would find it unsettling"] },
      { id: 97, type: "scale", text: "How much does it matter to you that your spouse is well-liked by your friends?", lo: "Not important", hi: "Very important" },
      { id: 98, type: "radio", text: "How do you feel about privacy within a marriage?", options: ["Full transparency — nothing should be hidden","Some privacy is healthy and expected","Privacy is very important to me","I haven't thought about this much"] },
      { id: 99, type: "radio", text: "Which best describes how you prefer to spend free time?", options: ["Out and about — socialising, exploring","A mix of going out and staying in","Mostly at home with occasional outings","Prefer to stay home"] },
      { id: 100, type: "scale", text: "How much does the idea of growing old together and long-term companionship matter to you?", lo: "I focus more on the present", hi: "It is central to what marriage means to me" },
    ]
  }
];

// ── Components ──────────────────────────────────────────────────────────────────

function RadioQuestion({ q, value, onChange }) {
  return (
    <div className="options-list">
      {q.options.map((opt, i) => (
        <button key={i} className={`option-item${value === i ? " selected" : ""}`} onClick={() => onChange(i)}>
          <span className="option-circle">{value === i && <span className="option-circle-inner" />}</span>
          {opt}
        </button>
      ))}
    </div>
  );
}

function ScaleQuestion({ q, value, onChange }) {
  return (
    <div className="scale-container">
      {[1,2,3,4,5].map(n => (
        <div key={n} className={`scale-item${value === n ? " selected" : ""}`} onClick={() => onChange(n)}>
          <div className="scale-num">{n}</div>
          <div className="scale-label">
            {n === 1 ? q.lo : n === 5 ? q.hi : ""}
          </div>
        </div>
      ))}
    </div>
  );
}

function RankQuestion({ q, value, onChange }) {
  const items = value || [...q.items];
  const move = (i, dir) => {
    const arr = [...items];
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    onChange(arr);
  };
  return (
    <div className="rank-list">
      {items.map((item, i) => (
        <div key={item} className="rank-item">
          <div className="rank-badge">{i + 1}</div>
          <div className="rank-text">{item}</div>
          <div className="rank-arrows">
            <button className="rank-arrow" onClick={() => move(i, -1)}>▲</button>
            <button className="rank-arrow" onClick={() => move(i, 1)}>▼</button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main App ────────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState("landing"); // landing | login | register | questionnaire | pending | dashboard
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Registration
  const [regStep, setRegStep] = useState(1); // 1 = account, 2 = profile
  const [regData, setRegData] = useState({
    email: "", password: "", full_name: "", gender: "", date_of_birth: "",
    nationality: "", city: "", occupation: "", education: "", bio: "",
    guardian_name: "", guardian_phone: ""
  });

  // Auth form
  const [authData, setAuthData] = useState({ email: "", password: "" });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Questionnaire
  const [qSection, setQSection] = useState(0);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setUser(session.user);
        loadProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) { setUser(session.user); loadProfile(session.user.id); }
      else { setUser(null); setProfile(null); setView("landing"); }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function loadProfile(authId) {
    setLoading(true);
    const { data } = await supabase.from("profiles").select("*").eq("auth_id", authId).single();
    setProfile(data);
    setLoading(false);
    if (!data) { setView("register"); return; }
    // Check if questionnaire done
    const { data: resp } = await supabase.from("responses").select("id").eq("profile_id", data.id).single();
    if (!resp) { setView("questionnaire"); }
    else if (data.status === "approved") { setView("dashboard"); }
    else { setView("pending"); }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setFormError(""); setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({ email: authData.email, password: authData.password });
    if (error) setFormError(error.message);
    setSubmitting(false);
  }

  async function handleRegisterAccount(e) {
    e.preventDefault();
    setFormError(""); setSubmitting(true);
    if (!regData.email || !regData.password) { setFormError("Email and password are required."); setSubmitting(false); return; }
    if (regData.password.length < 6) { setFormError("Password must be at least 6 characters."); setSubmitting(false); return; }
    setRegStep(2); setSubmitting(false);
  }

  async function handleRegisterProfile(e) {
    e.preventDefault();
    setFormError(""); setSubmitting(true);
    if (!regData.full_name || !regData.gender || !regData.date_of_birth) {
      setFormError("Please fill in all required fields."); setSubmitting(false); return;
    }
    const { data: authRes, error: authErr } = await supabase.auth.signUp({ email: regData.email, password: regData.password });
    if (authErr) { setFormError(authErr.message); setSubmitting(false); return; }
    const { error: profErr } = await supabase.from("profiles").insert({
      auth_id: authRes.user.id, email: regData.email, full_name: regData.full_name,
      gender: regData.gender, date_of_birth: regData.date_of_birth,
      nationality: regData.nationality, city: regData.city,
      occupation: regData.occupation, education: regData.education,
      bio: regData.bio, guardian_name: regData.guardian_name, guardian_phone: regData.guardian_phone,
      status: "pending"
    });
    if (profErr) { setFormError(profErr.message); setSubmitting(false); return; }
    setSubmitting(false);
  }

  async function handleSubmitQuestionnaire() {
    if (!profile) return;
    setSubmitting(true);
    const { error } = await supabase.from("responses").insert({ profile_id: profile.id, answers });
    if (error) { setFormError(error.message); setSubmitting(false); return; }
    setSubmitting(false);
    setView("pending");
  }

  const totalQuestions = SECTIONS.reduce((a, s) => a + s.questions.length, 0);
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / totalQuestions) * 100);

  const setAnswer = (qId, val) => setAnswers(prev => ({ ...prev, [qId]: val }));

  const currentSection = SECTIONS[qSection];
  const sectionAnswered = currentSection?.questions.every(q => answers[q.id] !== undefined);

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  if (loading) return (
    <div className="app">
      <style>{css}</style>
      <div className="loading"><div className="spinner" /><span>Loading</span></div>
    </div>
  );

  return (
    <div className="app">
      <style>{css}</style>

      {/* Nav */}
      <nav className="nav">
        <div className="nav-logo">&#9670;</div>
        <div className="nav-links">
          {user
            ? <button className="nav-btn" onClick={handleLogout}>Sign out</button>
            : <>
                <button className="nav-btn" onClick={() => { setAuthMode("login"); setView("login"); }}>Sign in</button>
                <button className="nav-btn primary" onClick={() => { setView("register"); setRegStep(1); }}>Register</button>
              </>
          }
        </div>
      </nav>

      {/* ── Landing ── */}
      {view === "landing" && (
        <main className="landing">
          <p className="landing-eyebrow">A new kind of matchmaking</p>
          <h1 className="landing-title">Where families find<br /><em>lasting connections</em></h1>
          <p className="landing-sub">
            Values and personality-based matching. Different approach, same purpose.
          </p>
          <div className="landing-actions">
            <button className="btn btn-gold" onClick={() => { setView("register"); setRegStep(1); }}>Begin your journey</button>
            <button className="btn btn-outline" onClick={() => { setAuthMode("login"); setView("login"); }}>Sign in</button>
          </div>
          <div className="landing-divider" />
        </main>
      )}

      {/* ── Login ── */}
      {view === "login" && (
        <div className="overlay">
          <div className="modal">
            <button className="modal-close" onClick={() => setView("landing")}>✕</button>
            <h2 className="modal-title">Welcome back</h2>
            <p className="modal-sub">Sign in to your rishta account.</p>
            {formError && <div className="form-error">{formError}</div>}
            <form onSubmit={handleLogin}>
              <div className="field">
                <label>Email</label>
                <input type="email" value={authData.email} onChange={e => setAuthData(p => ({...p, email: e.target.value}))} required />
              </div>
              <div className="field">
                <label>Password</label>
                <input type="password" value={authData.password} onChange={e => setAuthData(p => ({...p, password: e.target.value}))} required />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-gold btn-full" disabled={submitting}>{submitting ? "Signing in…" : "Sign in"}</button>
              </div>
            </form>
            <p className="form-switch">Don't have an account? <button onClick={() => { setView("register"); setRegStep(1); setFormError(""); }}>Register here</button></p>
          </div>
        </div>
      )}

      {/* ── Register ── */}
      {view === "register" && (
        <main className="register-page">
          <div className="step-indicator">
            <div className={`step-dot ${regStep >= 1 ? (regStep > 1 ? "done" : "active") : ""}`}>1</div>
            <div className={`step-line ${regStep > 1 ? "done" : ""}`} />
            <div className={`step-dot ${regStep >= 2 ? "active" : ""}`}>2</div>
          </div>

          {regStep === 1 && (
            <>
              <h1 className="page-title">Create your account</h1>
              <p className="page-sub">Start with your email and a secure password.</p>
              {formError && <div className="form-error">{formError}</div>}
              <div className="card">
                <form onSubmit={handleRegisterAccount}>
                  <div className="field">
                    <label>Email address</label>
                    <input type="email" value={regData.email} onChange={e => setRegData(p => ({...p, email: e.target.value}))} required />
                  </div>
                  <div className="field">
                    <label>Password</label>
                    <input type="password" value={regData.password} onChange={e => setRegData(p => ({...p, password: e.target.value}))} required />
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="btn btn-gold btn-full">Continue</button>
                  </div>
                </form>
              </div>
              <p className="form-switch">Already registered? <button onClick={() => { setView("login"); setFormError(""); }}>Sign in</button></p>
            </>
          )}

          {regStep === 2 && (
            <>
              <h1 className="page-title">Your profile</h1>
              <p className="page-sub">This information will be shared with families upon a match. All fields marked * are required.</p>
              {formError && <div className="form-error">{formError}</div>}
              <form onSubmit={handleRegisterProfile}>
                <div className="card">
                  <div className="card-title">Personal details</div>
                  <div className="field">
                    <label>Full name *</label>
                    <input type="text" value={regData.full_name} onChange={e => setRegData(p => ({...p, full_name: e.target.value}))} required />
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label>Gender *</label>
                      <select value={regData.gender} onChange={e => setRegData(p => ({...p, gender: e.target.value}))} required>
                        <option value="">Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                    <div className="field">
                      <label>Date of birth *</label>
                      <input type="date" value={regData.date_of_birth} onChange={e => setRegData(p => ({...p, date_of_birth: e.target.value}))} required />
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label>Nationality</label>
                      <input type="text" value={regData.nationality} onChange={e => setRegData(p => ({...p, nationality: e.target.value}))} />
                    </div>
                    <div className="field">
                      <label>City (UK)</label>
                      <input type="text" value={regData.city} onChange={e => setRegData(p => ({...p, city: e.target.value}))} />
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label>Occupation</label>
                      <input type="text" value={regData.occupation} onChange={e => setRegData(p => ({...p, occupation: e.target.value}))} />
                    </div>
                    <div className="field">
                      <label>Education level</label>
                      <select value={regData.education} onChange={e => setRegData(p => ({...p, education: e.target.value}))}>
                        <option value="">Select</option>
                        <option>GCSE / A-Level</option>
                        <option>Undergraduate degree</option>
                        <option>Postgraduate degree</option>
                        <option>PhD</option>
                        <option>Trade / vocational</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="field">
                    <label>Short bio (optional)</label>
                    <textarea value={regData.bio} onChange={e => setRegData(p => ({...p, bio: e.target.value}))} placeholder="A few words about yourself..." />
                  </div>
                </div>

                <div className="card">
                  <div className="card-title">Guardian / parent details</div>
                  <div className="field">
                    <label>Guardian name</label>
                    <input type="text" value={regData.guardian_name} onChange={e => setRegData(p => ({...p, guardian_name: e.target.value}))} />
                  </div>
                  <div className="field">
                    <label>Guardian phone (UK)</label>
                    <input type="tel" value={regData.guardian_phone} onChange={e => setRegData(p => ({...p, guardian_phone: e.target.value}))} placeholder="+44..." />
                  </div>
                </div>

                <div style={{display:"flex", gap:"1rem"}}>
                  <button type="button" className="btn btn-outline" onClick={() => setRegStep(1)}>Back</button>
                  <button type="submit" className="btn btn-gold" style={{flex:1}} disabled={submitting}>{submitting ? "Creating account…" : "Submit for review"}</button>
                </div>
              </form>
            </>
          )}
        </main>
      )}

      {/* ── Questionnaire ── */}
      {view === "questionnaire" && (
        <main className="q-page">
          <p className="q-progress-label">Your compatibility questionnaire — {progress}% complete</p>
          <div className="q-progress-bar"><div className="q-progress-fill" style={{width: `${progress}%`}} /></div>

          <h2 className="q-section-title">{currentSection.title}</h2>
          <p className="q-section-sub">{currentSection.subtitle}</p>

          {currentSection.questions.map((q, i) => (
            <div className="question-block" key={q.id}>
              <div className="q-number">Question {q.id} of {totalQuestions}</div>
              <div className="q-text">{q.text}</div>
              {q.type === "radio" && <RadioQuestion q={q} value={answers[q.id]} onChange={v => setAnswer(q.id, v)} />}
              {q.type === "scale" && <ScaleQuestion q={q} value={answers[q.id]} onChange={v => setAnswer(q.id, v)} />}
              {q.type === "rank" && <RankQuestion q={q} value={answers[q.id]} onChange={v => setAnswer(q.id, v)} />}
            </div>
          ))}

          <div className="q-nav">
            {qSection > 0
              ? <button className="btn-back" onClick={() => setQSection(s => s - 1)}>← Previous section</button>
              : <span />
            }
            {qSection < SECTIONS.length - 1
              ? <button className="btn btn-gold" onClick={() => { if(sectionAnswered) setQSection(s => s + 1); }} style={{opacity: sectionAnswered ? 1 : 0.4, cursor: sectionAnswered ? "pointer" : "not-allowed"}}>
                  Next section →
                </button>
              : <button className="btn btn-gold" onClick={handleSubmitQuestionnaire} disabled={submitting || answeredCount < totalQuestions} style={{opacity: answeredCount >= totalQuestions ? 1 : 0.4}}>
                  {submitting ? "Submitting…" : "Submit questionnaire"}
                </button>
            }
          </div>
          {formError && <div className="form-error" style={{marginTop:"1rem"}}>{formError}</div>}
        </main>
      )}

      {/* ── Pending ── */}
      {view === "pending" && (
        <main className="dashboard">
          <div className="status-badge pending"><span className="status-dot" />Awaiting review</div>
          <h1 className="page-title">You're in the queue</h1>
          <p className="page-sub" style={{marginBottom:"2rem"}}>
            Your profile and questionnaire have been submitted. Our team will review your application and you'll receive an email once you've been approved.
            This usually takes 1–3 working days.
          </p>
          <div className="card">
            <div className="card-title">What happens next</div>
            <div style={{display:"flex", flexDirection:"column", gap:"1rem"}}>
              {["Your profile is reviewed by our team","Once approved, our algorithm finds your top matches","You'll receive up to 5 compatibility reports","Families connect directly — no middlemen"].map((step, i) => (
                <div key={i} style={{display:"flex", gap:"1rem", alignItems:"flex-start"}}>
                  <div style={{width:24, height:24, border:"1px solid rgba(201,168,76,0.4)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.72rem", color:"var(--gold)", flexShrink:0}}>{i+1}</div>
                  <p style={{fontSize:"0.9rem", color:"var(--text-muted)", lineHeight:1.6}}>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* ── Dashboard (approved) ── */}
      {view === "dashboard" && (
        <main className="dashboard">
          <div className="status-badge approved"><span className="status-dot" />Profile approved</div>
          <h1 className="page-title">Your matches</h1>
          <p className="page-sub">Based on your questionnaire, here are your top compatibility matches.</p>
          <div className="card" style={{textAlign:"center", padding:"3rem", color:"var(--text-muted)"}}>
            <p style={{fontFamily:"Cormorant Garamond, serif", fontSize:"1.4rem", marginBottom:"0.5rem", color:"var(--cream)"}}>Matches are being generated</p>
            <p style={{fontSize:"0.85rem"}}>Our algorithm is finding your most compatible profiles. Check back soon.</p>
          </div>
        </main>
      )}
    </div>
  );
}

