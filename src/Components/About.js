import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import "./About.css";


function About() {
  return (
    <section className="about-section">
      <Container>
        <Row className="align-items-center">
          {/* Left Side - Image */}
          <Col md={5} className="text-center mb-4 mb-md-0">
            <Image src="/rach.jpeg" alt="Rachana" fluid />
          </Col>

          {/* Right Side - Content */}
          <Col md={7}>
            <h2>About Me</h2>
            <p className="lead">
              Hi, I'm <span className="fw-bold text-primary">Rachana Bhilare</span>, 
              a passionate Full Stack Developer who enjoys building modern, 
              interactive, and scalable web applications.
            </p>
            <p>
              Skilled in <span className="fw-bold">React, Node.js, Python, and SQL</span>, 
              I love solving real-world problems and learning new technologies. 
              My mission is to deliver impactful solutions while continuously 
              improving my technical and creative skills.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
