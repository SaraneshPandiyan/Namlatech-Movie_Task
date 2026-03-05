import { Link } from "react-router-dom";

export default function ProfileHome() {
  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1 className="profile-name">Saranesh Pandiyan</h1>
        <p className="profile-role">Software Tester | Frontend Developer</p>

        <div className="profile-section">
          <h2>About Me</h2>
          <p>
            Hi, I’m Saranesh. I’m interested in software testing and frontend
            development. I like working on real-time projects where I can learn
            new skills and improve my coding and testing knowledge. I recently
            worked on a Movie Collection project using TMDB API for a company
            assignment in NAMLATECH.
          </p>
        </div>

        <div className="profile-section">
          <h2>Contact</h2>
          <p>
            📞 <b>Mobile:</b> +91 9345802040
          </p>
          <p>
            📧 <b>Email:</b> saraneshpandiyans@gmail.com
          </p>
          <p>
            🔗 <b>LinkedIn:</b>{" "}
            <a
              className="profile-link"
              href="https://www.linkedin.com/in/saranesh-pandiyan-51858025b"
              target="_blank"
              rel="noreferrer"
            >
              Linked In Page
            </a>
          </p>
        </div>

        <div className="profile-section">
          <h2>Skills</h2>
          <div className="skills-grid">
            <span>Manual Testing</span>
            <span>Java</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>SDLC & STLC</span>
            <span>API Integration</span>
            <span>Test Case Design</span>
          </div>
        </div>

        <div className="profile-section">
          <h2>Company Project Task</h2>

          <div className="project-box">
            <h3>NAMLATECH Movie Collection App</h3>
            <ul>
              <li>✅ Integrated TMDB API successfully</li>
              <li>✅ Displayed movie collection list in grid view</li>
              <li>✅ Implemented search functionality</li>
              <li>✅ Added Tamil, Telugu, and English filter buttons</li>
              <li>✅ Created movie details page with complete info</li>
              <li>✅ Routing completed (Home → Details)</li>
              <li>✅ UI improvements and final checking in progress</li>
            </ul>
          </div>
        </div>

        <div className="profile-actions">
          <Link to="/movies" className="profile-btn">
            Go to Movie App →
          </Link>
        </div>
      </div>
    </div>
  );
}
