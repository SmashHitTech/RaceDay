import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { teamMembers, trainingPlans } from '../data/trainingPlans';
import WeekCard from '../components/WeekCard';
import ProgressTracker from '../components/ProgressTracker';
import './MemberPage.css';

function MemberPage() {
  const { memberId } = useParams();
  const member = teamMembers.find((m) => m.id === memberId);
  const plan = trainingPlans[memberId];

  const storageKey = `raceday-progress-${memberId}`;
  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : {};
  });

  const [activeWeek, setActiveWeek] = useState(0);

  if (!member || !plan) {
    return (
      <div className="not-found">
        <h2>Member not found</h2>
        <Link to="/">Back to home</Link>
      </div>
    );
  }

  const toggleDay = (weekIndex, dayIndex) => {
    const key = `${weekIndex}-${dayIndex}`;
    const updated = { ...completed, [key]: !completed[key] };
    setCompleted(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const totalDays = plan.weeks.length * 7;
  const completedCount = Object.values(completed).filter(Boolean).length;

  return (
    <div className="member-page" style={{ '--member-color': member.color }}>
      <Link to="/" className="back-link">&larr; Back to team</Link>

      <header className="member-header">
        <div className="member-emoji">{member.emoji}</div>
        <div>
          <h1 className="member-title">{plan.title}</h1>
          <p className="member-subtitle">{plan.subtitle}</p>
        </div>
      </header>

      <ProgressTracker
        completed={completedCount}
        total={totalDays}
        color={member.color}
      />

      <div className="week-tabs">
        {plan.weeks.map((week, i) => {
          const weekCompleted = week.days.every(
            (_, dayIdx) => completed[`${i}-${dayIdx}`]
          );
          return (
            <button
              key={i}
              className={`week-tab ${activeWeek === i ? 'active' : ''} ${weekCompleted ? 'completed' : ''}`}
              onClick={() => setActiveWeek(i)}
            >
              <span className="tab-num">W{week.week}</span>
              {weekCompleted && <span className="tab-check">&#10003;</span>}
            </button>
          );
        })}
      </div>

      <WeekCard
        week={plan.weeks[activeWeek]}
        weekIndex={activeWeek}
        completed={completed}
        onToggle={toggleDay}
        color={member.color}
      />

      <div className="week-nav">
        <button
          className="week-nav-btn"
          disabled={activeWeek === 0}
          onClick={() => setActiveWeek((w) => w - 1)}
        >
          &larr; Previous Week
        </button>
        <button
          className="week-nav-btn"
          disabled={activeWeek === plan.weeks.length - 1}
          onClick={() => setActiveWeek((w) => w + 1)}
        >
          Next Week &rarr;
        </button>
      </div>
    </div>
  );
}

export default MemberPage;
