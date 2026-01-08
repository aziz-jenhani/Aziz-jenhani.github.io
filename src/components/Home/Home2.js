import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/2.png";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineTwitter,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I am a passionate{" "}
              <b className="purple">junior full-stack software developer</b>{" "}
              specialized in building modern web and mobile applications.
              <br />
              <br />
              With a solid academic background in{" "}
              <b className="purple">software engineering</b> and hands-on
              experience across multiple projects and internships, I enjoy
              transforming ideas into{" "}
              <b className="purple">
                scalable, high-performance digital solutions
              </b>
              .
              <br />
              <br />
              My technical expertise spans{" "}
              <b className="purple">
                React, Next.js, React Native, NestJS, and TypeScript
              </b>
              , covering modern frontend and backend architectures. I have
              worked in <b className="purple">Agile environments</b>,
              contributing to responsive user interfaces, robust APIs, and
              end-to-end solutions.
              <br />
              <br />I am particularly interested in building{" "}
              <b className="purple">
                innovative web technologies and digital products
              </b>
              , as well as exploring areas related to{" "}
              <b className="purple">
                Artificial Intelligence and Natural Language Processing
              </b>
              .
              <br />
              <br />
              Driven by curiosity and continuous learning, I strive to write{" "}
              <b className="purple">clean, maintainable code</b> and deliver
              real value through collaboration and strong technical execution.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/aziz-jenhani"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://twitter.com/AzizJenhani2"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiOutlineTwitter />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/ahmed-aziz-jenhani-2345471ab/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/jenhani.aziz/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
