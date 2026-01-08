import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi! I’m <span className="purple">Ahmed Aziz Jenhani</span>, a{" "}
            <span className="purple">junior full-stack software engineer</span>{" "}
            based in <span className="purple">Nabeul, Tunisia</span>.
            <br />
            Specialized in <span className="purple">
              Computer Science
            </span>, <span className="purple">Software Engineering</span>, and{" "}
            <span className="purple">Web & Mobile Development</span>.
            <br />
            <br />
            Beyond coding, I enjoy staying curious and active through:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing games
            </li>
            <li className="about-activity">
              <ImPointRight /> Sports & fitness
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and exploring new cultures
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            “Strive to build things that make a difference.”
          </p>
          <footer className="blockquote-footer">A.A. Jenhani</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
