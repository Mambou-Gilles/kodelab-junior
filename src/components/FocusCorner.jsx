import { useEffect, useRef, useState } from 'react';
import {
  LENGTHS, MODES, chooseMode, fmt, markSeen, pause, reset, secondsLeft, setFocusMinutes, skip, start, todayCount, useFocus,
} from '../lib/focus.js';
import { GOALS, POINTS, dayKey, lastWeek, onReward, setGoal, streakOf, useRewards } from '../lib/rewards.js';

const BREAK_TIPS = [
  'Stand up and stretch your arms high.',
  'Drink a glass of water.',
  'Look at something far away to rest your eyes.',
  'Walk around for a minute.',
  'Take three slow, deep breaths.',
];

// Top-bar buttons (streak and focus timer), their shared panel, a floating timer while it runs,
// and small "+10 points" pop-ups.
export default function FocusCorner() {
  const focus = useFocus();
  const rewards = useRewards();
  const [open, setOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const box = useRef(null);
  const left = secondsLeft(focus);
  const running = focus.status === 'running';
  const streak = streakOf(rewards.days);
  const today = rewards.days[dayKey()] || 0;
  const tip = BREAK_TIPS[new Date().getMinutes() % BREAK_TIPS.length];

  // The browser tab shows the time while a block is running.
  useEffect(() => {
    if (!running) return;
    const base = document.title.replace(/^\(\d\d:\d\d[^)]*\) /, '');
    document.title = `(${fmt(left)} ${focus.mode === 'focus' ? 'focus' : 'break'}) ${base}`;
  }, [left, running, focus.mode]);
  useEffect(() => {
    if (!running) document.title = document.title.replace(/^\(\d\d:\d\d[^)]*\) /, '');
  }, [running]);

  // When a block ends, open the panel so the learner sees what's next.
  useEffect(() => { if (focus.status === 'done') setOpen(true); }, [focus.status]);
  // Closing the panel counts as having seen that message, so it doesn't open again on the next visit.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) markSeen();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const show = () => { setOpen(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    window.addEventListener('jsq:open-focus', show);
    return () => window.removeEventListener('jsq:open-focus', show);
  }, []);

  useEffect(() => onReward((r) => {
    const id = Date.now() + Math.random();
    const extra = r.goalJustMet ? '🎯 Daily goal reached!' : r.streakStarted ? `🔥 ${r.streak}-day streak!` : '';
    setToasts((t) => [...t, { id, text: `+${r.amount} ⭐ ${r.label}`, extra }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (box.current && !box.current.contains(e.target) && !e.target.closest('.focus-pill')) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const total = (focus.mode === 'focus' ? focus.focusMinutes : focus.mode === 'short' ? 5 : 15) * 60;
  const pct = Math.min(100, Math.round(((total - left) / total) * 100));
  const goalPct = Math.min(100, Math.round((today / rewards.goal) * 100));

  return (
    <div className="focus-corner" ref={box}>
      <button className={'stat-btn' + (streak ? ' lit' : '')} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={`Streak ${streak} days, ${rewards.points} points. Open focus and progress`}>
        <span aria-hidden="true">🔥</span>{streak}
        <span className="stat-sep wide-only" aria-hidden="true">·</span>
        <span className="wide-only" aria-hidden="true">⭐</span><span className="wide-only">{rewards.points}</span>
      </button>
      <button className={'focus-btn' + (running ? ' running m-' + focus.mode : '')} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={running || focus.status === 'paused' ? `Focus timer: ${fmt(left)} left` : 'Focus timer'}>
        <span aria-hidden="true">⏱</span>{running || focus.status === 'paused' ? <span>{fmt(left)}</span> : <span className="wide-only">Focus</span>}
      </button>

      {open && (
        <div className="focus-panel" role="dialog" aria-label="Focus timer and progress">
          <section className={'timer-box m-' + focus.mode}>
            <div className="mode-pills" role="group" aria-label="Timer mode">
              {Object.entries(MODES).map(([m, name]) => (
                <button key={m} className={focus.mode === m ? 'on' : ''} aria-pressed={focus.mode === m} onClick={() => chooseMode(m)}>{name}</button>
              ))}
            </div>

            {focus.status === 'done' && (
              <p className="timer-msg">
                {focus.mode === 'focus' ? '☕ Break over! Ready for another focus block?' : `🎉 Great focus! +${POINTS.focus} ⭐ Time for a ${focus.mode === 'long' ? 'long' : 'short'} break. ${tip}`}
              </p>
            )}
            {focus.status !== 'done' && focus.mode !== 'focus' && <p className="timer-msg soft">Break time. {tip}</p>}

            <div className="timer-face" style={{ '--pct': pct + '%' }}>
              <span className="timer-time" aria-live="off">{fmt(left)}</span>
              <span className="timer-label">{MODES[focus.mode]}</span>
            </div>

            <div className="timer-actions">
              {running
                ? <button className="btn" onClick={pause}>⏸ Pause</button>
                : <button className="btn run" onClick={start}>▶ {focus.status === 'paused' ? 'Resume' : 'Start'}</button>}
              <button className="btn ghost" onClick={reset} disabled={focus.status === 'idle'}>↺ Reset</button>
              <button className="btn ghost" onClick={skip}>Skip ⏭</button>
            </div>

            <div className="timer-settings">
              <span>Focus length:</span>
              {LENGTHS.focus.map((m) => (
                <button key={m} className={focus.focusMinutes === m ? 'on' : ''} aria-pressed={focus.focusMinutes === m} onClick={() => setFocusMinutes(m)} disabled={running && focus.mode === 'focus'}>{m} min</button>
              ))}
            </div>
            <p className="rounds" aria-label={`${focus.round} of 4 focus blocks before a long break`}>
              {[0, 1, 2, 3].map((i) => <span key={i} className={i < focus.round ? 'dot on' : 'dot'} />)}
              <span>{todayCount(focus)} focus {todayCount(focus) === 1 ? 'block' : 'blocks'} today</span>
            </p>
          </section>

          <section className="streak-box">
            <div className="streak-head">
              <div className={'flame' + (today > 0 ? ' lit' : '')}>🔥 <strong>{streak}</strong> day{streak === 1 ? '' : 's'}</div>
              <div className="points">⭐ <strong>{rewards.points}</strong> points</div>
            </div>
            <p className="streak-note">
              {today > 0
                ? 'You learned today. Your streak is safe! 🎉'
                : streak > 0 ? 'Earn some points today to keep your streak going!' : 'Solve a task or finish a focus block to start a streak.'}
              {rewards.best > 1 && <> Best: {rewards.best} days.</>}
            </p>
            <div className="goal">
              <div className="goal-row"><span>Today: {today} / {rewards.goal} ⭐</span>{today >= rewards.goal && <span>🎯 Goal reached!</span>}</div>
              <span className="progress-track"><span className="progress-fill" style={{ width: goalPct + '%' }} /></span>
            </div>
            <ol className="week" aria-label="The last 7 days">
              {lastWeek(rewards.days).map((d) => (
                <li key={d.key} className={(d.points ? 'on' : '') + (d.today ? ' today' : '')} title={`${d.points} points`}>
                  <span className="wk-dot">{d.points ? '🔥' : ''}</span>
                  <span className="wk-name">{d.name}</span>
                </li>
              ))}
            </ol>
            <div className="goal-pick">
              <span>Daily goal:</span>
              {GOALS.map((g) => <button key={g} className={rewards.goal === g ? 'on' : ''} aria-pressed={rewards.goal === g} onClick={() => setGoal(g)}>{g}</button>)}
            </div>
            <p className="how-points">Your turn task +{POINTS.try} · exercise +{POINTS.exercise} · topic done +{POINTS.lesson} · focus block +{POINTS.focus}</p>
          </section>
        </div>
      )}

      {(running || focus.status === 'paused') && !open && (
        <button className={'focus-pill m-' + focus.mode} onClick={() => setOpen(true)} aria-label={`${MODES[focus.mode]}: ${fmt(left)} left. Open the timer`}>
          {focus.mode === 'focus' ? '🎯' : '☕'} {fmt(left)}{focus.status === 'paused' ? ' ⏸' : ''}
        </button>
      )}

      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">{t.text}{t.extra && <strong>{t.extra}</strong>}</div>
        ))}
      </div>
    </div>
  );
}
