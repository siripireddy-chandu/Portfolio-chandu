import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/svgviewer-png-output.png";
import Tilt from "react-parallax-tilt";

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
              I’m a <b className="purple">Software Engineer</b> with 1 year of
              hands-on experience in designing, developing, and deploying
              end-to-end mobile and web applications.
              <br />
              <br />
              I’m proficient in
              <i>
                <b className="purple">
                  {" "}
                  JavaScript, React, React Native, and Android Studio{" "}
                </b>
              </i>
              , with a strong understanding of front-end development, UI/UX
              principles, and cross-platform app integration.
              <br />
              <br />
              I have experience working across the full software development
              lifecycle — from
              <i>
                <b className="purple">
                  {" "}
                  planning and coding to testing and deployment{" "}
                </b>
              </i>
              , ensuring scalable and maintainable solutions.
              <br />
              <br />
              I’m passionate about writing clean, efficient code that enhances
              performance and user engagement, continuously learning new
              technologies, and delivering
              <b className="purple"> innovative, user-centered </b>
              digital experiences.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
