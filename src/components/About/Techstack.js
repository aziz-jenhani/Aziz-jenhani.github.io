import React from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

import { Col, Row } from "react-bootstrap";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiGit,
  DiCss3,
  DiHtml5,
  DiSymfony,
} from "react-icons/di";
import {
  SiTailwindcss,
  SiGithub,
  SiMysql,
  SiFigma,
  SiTypescript,
  SiPhp,
  SiAngular,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiDocker,
  SiJest,
  SiGitlab,
  SiSupabase,
  SiFirebase,
} from "react-icons/si";
import { FaBootstrap } from "react-icons/fa";
const TechTooltip = ({ text, children }) => (
  <OverlayTrigger
    placement="top"
    overlay={<Tooltip>{text}</Tooltip>}
  >
    <div >
      {children}
    </div>
  </OverlayTrigger>
);

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>

      {/* Frontend */}
      <Col xs={4} md={2} className="tech-icons" 
      >
        <TechTooltip text="HTML5">
          <DiHtml5 />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="CSS3">
          <DiCss3 />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Tailwind CSS">
          <SiTailwindcss />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Bootstrap">
          <FaBootstrap />
        </TechTooltip>
      </Col>

      {/* Languages */}
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="JavaScript">
          <DiJavascript1 />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="TypeScript">
          <SiTypescript />
        </TechTooltip>
      </Col>

      {/* Frameworks */}
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="React">
          <DiReact />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="React Native">
          <DiReact />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Next.js">
          <SiNextdotjs />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Angular">
          <SiAngular />
        </TechTooltip>
      </Col>

      {/* Backend */}
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Node.js">
          <DiNodejs />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="NestJS">
          <SiNestjs />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="PHP">
          <SiPhp />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Symfony">
          <DiSymfony />
        </TechTooltip>
      </Col>

      {/* Databases */}
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="MySQL">
          <SiMysql />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="PostgreSQL">
          <SiPostgresql />
        </TechTooltip>
      </Col>

      {/* DevOps & Tools */}
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Docker">
          <SiDocker />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Git">
          <DiGit />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="GitHub">
          <SiGithub />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="GitLab CI/CD">
          <SiGitlab />
        </TechTooltip>
      </Col>

      {/* Testing & Design */}
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Jest">
          <SiJest />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Figma">
          <SiFigma />
        </TechTooltip>
      </Col>

      {/* BaaS */}
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Supabase">
          <SiSupabase />
        </TechTooltip>
      </Col>
      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Firebase">
          <SiFirebase />
        </TechTooltip>
      </Col>

    </Row>
  );
}

export default Techstack;
