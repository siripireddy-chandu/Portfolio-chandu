import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import ProjectCard from "./ProjectCards";
import Lottie from "lottie-react";
import animationData from "../../Assets/lottie/project.json"; // your lottie file

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />

      <Container>
        <h1 className="project-heading">
          My <strong className="purple">Work Experience</strong>
        </h1>

        <Row className="align-items-center mt-4">
          {/* LEFT SIDE – LOTTIE */}
          <Col md={6} className="text-center">
            <Lottie
              animationData={animationData}
              loop={true}
              style={{ height: "450px" }}
            />
          </Col>

          {/* RIGHT SIDE – STACKED THREE CARDS */}
          <Col md={6}>
            <Row>
              <Col md={12} className="mb-4">
                <ProjectCard
                  subtitle="06/2024 – 08/2024"
                  title="Freelance Web Developer"
                  description="FLAW SKIN PRIVATE LIMITED"
                  demoLink="https://flawskin.com/"
                />
              </Col>

              <Col md={12} className="mb-4">
                <ProjectCard
                 subtitle="09/2024 – 04/2025"
                  title="Trainee"
                  description="Riversilica Technologies Pvt Ltd."
                />
              </Col>

              <Col md={12} className="mb-4">
                <ProjectCard
                 subtitle="05/2025 – Present"
                  title="Orno Technologies"
                  description="Software Developer"
                />
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
