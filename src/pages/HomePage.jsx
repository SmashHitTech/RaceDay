import { Link } from 'react-router-dom';
import { teamMembers } from '../data/trainingPlans';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home">
      <header className="home-header">
        <h1 className="home-title">
          <span className="title-accent">&#9889;</span> Team RaceDay
        </h1>
        <p className="home-subtitle">
          Three disciplines. One team. Let's get race ready together.
        </p>
      </header>

      <div className="team-grid">
        {teamMembers.map((member) => (
          <Link
            key={member.id}
            to={`/member/${member.id}`}
            className="team-card"
            style={{
              '--card-color': member.color,
              '--card-glow': `var(--${member.id}-glow)`,
            }}
          >
            <div className="card-emoji">{member.emoji}</div>
            <h2 className="card-name">{member.name}</h2>
            <div className="card-discipline">{member.discipline}</div>
            <div className="card-cta">
              View Training Plan <span className="arrow">&rarr;</span>
            </div>
          </Link>
        ))}
      </div>

      <section className="race-overview">
        <h2>Race Day Breakdown</h2>
        <div className="overview-items">
          <div className="overview-item" style={{ '--item-color': 'var(--runner)' }}>
            <div className="overview-icon">&#127939;</div>
            <div className="overview-detail">
              <strong>5 km Run</strong>
              <span>8-week plan from easy jogs to race pace</span>
            </div>
          </div>
          <div className="overview-connector">&#8594;</div>
          <div className="overview-item" style={{ '--item-color': 'var(--cyclist)' }}>
            <div className="overview-icon">&#128692;</div>
            <div className="overview-detail">
              <strong>20 km Cycle</strong>
              <span>8-week plan from base miles to race simulation</span>
            </div>
          </div>
          <div className="overview-connector">&#8594;</div>
          <div className="overview-item" style={{ '--item-color': 'var(--kayaker)' }}>
            <div className="overview-icon">&#128758;</div>
            <div className="overview-detail">
              <strong>2 km Kayak</strong>
              <span>8-week plan from first strokes to full speed</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
