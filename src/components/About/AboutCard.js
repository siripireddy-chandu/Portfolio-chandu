import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Siripireddy Chandu</span>, a
            passionate <span className="purple">Software Engineer</span> with
            around <span className="purple">1 year of hands-on experience</span>{" "}
            in building end-to-end mobile and web applications.
            <br />
            <br />
            I specialize in developing user-focused, scalable solutions using
            modern technologies like{" "}
            <span className="purple">
              JavaScript, React, React Native, and Android Studio
            </span>
            . I have a strong understanding of front-end development, UI/UX
            principles, and cross-platform application integration.
            <br />
            <br />
            I’ve worked across the complete software development lifecycle —
            from planning and development to testing and deployment — and I
            enjoy writing clean, maintainable code that improves performance
            and user engagement.
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Building Mobile & Web Applications
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring New Technologies
            </li>
            <li className="about-activity">
              <ImPointRight /> Improving UI/UX & Performance
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Passionate about learning, building, and delivering meaningful
            digital experiences."
          </p>
          <footer className="blockquote-footer">Chandu</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
