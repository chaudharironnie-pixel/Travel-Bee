import aboutImg from "../assets/images/about_img.png";
import { FaExternalLinkAlt } from "react-icons/fa";
import "./styles/About.css";

const About = () => {
  return (
    <div className="about-container page-content">
      <div className="about-card">
        <h1 className="about-title">About</h1>
        <div className="profile-section">
          <img src={aboutImg} className="profile-image" alt="Ronnie Chaudhari" />
          <h2 className="profile-name">Ronnie Chaudhari</h2>
        </div>
        <ul className="social-links">
          <li>
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <FaExternalLinkAlt />
            </a>
          </li>
          <li>
            <a
              href="
https://www.linkedin.com/in/dhaval-chaudhari-3456b0341?utm_source=share_via&utm_content=profile&utm_medium=member_android
"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <FaExternalLinkAlt />
            </a>
          </li>
        </ul>
        <p className="about-description">
          Hi, I'm Ronnie Chaudhari, an intern with a passion for web development.
          TravelBee is a semester project created as part of my academic learning, focused on building a simple and user-friendly travel application.
          <br /><br />
          Through this project, I worked on backend and frontend concepts, API development, and database integration. This application reflects my learning journey and practical implementation of real-world web technologies.
          <br /><br />
          I'm continuously improving my skills and exploring new technologies to become a better full-stack developer.
        </p>
      </div>
    </div>
  );
};

export default About;