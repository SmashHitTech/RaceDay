import './ProgressTracker.css';

function ProgressTracker({ completed, total, color }) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="progress-tracker">
      <div className="progress-info">
        <span className="progress-label">Training Progress</span>
        <span className="progress-pct" style={{ color }}>{pct}%</span>
      </div>
      <div className="progress-bar-bg">
        <div
          className="progress-bar-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <div className="progress-detail">
        {completed} of {total} sessions completed
      </div>
    </div>
  );
}

export default ProgressTracker;
