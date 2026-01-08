import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiWindows,
  SiVisualstudiocode,
  SiPostman,
  SiXampp,
  SiStrapi,
} from "react-icons/si";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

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

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>

      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Windows">
          <SiWindows />
        </TechTooltip>
      </Col>

      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="VS Code">
          <SiVisualstudiocode />
        </TechTooltip>
      </Col>

      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Postman">
          <SiPostman />
        </TechTooltip>
      </Col>

      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="Strapi">
          <SiStrapi />
        </TechTooltip>
      </Col>

      <Col className="tech-icons" xs={4} md={2}>
        <TechTooltip text="XAMPP">
          <SiXampp />
        </TechTooltip>
      </Col>

    </Row>
  );
}

export default Toolstack;
