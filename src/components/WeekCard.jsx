import './WeekCard.css';

const typeLabels = {
  rest: 'Rest',
  run: 'Run',
  ride: 'Ride',
  paddle: 'Paddle',
  speed: 'Speed',
  strength: 'Strength',
  cross: 'Cross-train',
  race: 'Race Day',
};

const typeIcons = {
  rest: '\u{1F4A4}',
  run: '\u{1F3C3}',
  ride: '\u{1F6B4}',
  paddle: '\u{1F6F6}',
  speed: '\u26A1',
  strength: '\u{1F4AA}',
  cross: '\u{1F504}',
  race: '\u{1F3C1}',
};

function WeekCard({ week, weekIndex, completed, onToggle, color }) {
  return (
    <div className="week-card">
      <div className="week-card-header">
        <div>
          <h3 className="week-num">Week {week.week}</h3>
          <p className="week-theme" style={{ color }}>{week.theme}</p>
        </div>
        <div className="week-progress-mini">
          {week.days.filter((_, i) => completed[`${weekIndex}-${i}`]).length} / {week.days.length}
        </div>
      </div>

      <div className="day-list">
        {week.days.map((day, dayIndex) => {
          const key = `${weekIndex}-${dayIndex}`;
          const isDone = completed[key];
          return (
            <button
              key={key}
              className={`day-row ${isDone ? 'done' : ''} type-${day.type}`}
              onClick={() => onToggle(weekIndex, dayIndex)}
            >
              <div className="day-check">
                {isDone ? (
                  <span className="check-mark">&#10003;</span>
                ) : (
                  <span className="check-empty" />
                )}
              </div>
              <div className="day-name">{day.day}</div>
              <div className="day-session">{day.session}</div>
              <div className="day-type">
                <span className="type-icon">{typeIcons[day.type]}</span>
                <span className="type-label">{typeLabels[day.type]}</span>
              </div>
            </button>
          );
        })}
      </div>

      {week.tip && (
        <div className="week-tip">
          <span className="tip-icon">&#128161;</span>
          <span>{week.tip}</span>
        </div>
      )}
    </div>
  );
}

export default WeekCard;
