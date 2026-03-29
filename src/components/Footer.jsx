import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-about">
          <h3>About This Project</h3>
          <p className="team-description">
            This Solar System project is an interactive web application designed
            to explore the planets and their unique characteristics. Built with
            modern web technologies, it provides an engaging and educational
            experience for users to learn about space in a simple and visually
            appealing way.
          </p>
        </div>

        {/* Links Section */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#planets">Planets</a>
            </li>
            <li>
              <a href="#facts">Facts</a>
            </li>
            <li>
              <a href="#contact">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Team Profiles Section */}
        <div className="footer-profiles">
          <h3>Connect With Us</h3>
          <ul className="profile-links">
            <li>
              <a
                href="https://github.com/Anurella"
                target="_blank"
                rel="noopener noreferrer"
              >
                Amaka's GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/ifeomaokocha"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ifeoma's LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://tsacademyonline.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                TS Academy
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>
            &copy; {new Date().getFullYear()} Solar System Explorer. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
