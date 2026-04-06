import { Link, useLocation } from 'react-router-dom';
import { teamMembers } from '../data/trainingPlans';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">&#9889;</span>
          <span className="brand-text">RaceDay</span>
        </Link>
        <div className="navbar-links">
          {teamMembers.map((member) => (
            <Link
              key={member.id}
              to={`/member/${member.id}`}
              className={`navbar-link ${location.pathname === `/member/${member.id}` ? 'active' : ''}`}
              style={{ '--member-color': member.color }}
            >
              <span className="nav-emoji">{member.emoji}</span>
              <span className="nav-label">{member.discipline}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
