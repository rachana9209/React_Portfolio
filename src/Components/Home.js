import React from "react";
import { Container, Row, Col, Button, Image } from "react-bootstrap";
import "./Home.css";   

function Home() {
  return (
    <section className="home-section">
      <Container>
        <Row className="align-items-center text-center text-md-start">
          <Col md={6}>
            <h1>
              Hi, I'm <span>Rachana 👋</span>
            </h1>
            <p className="lead">
              A passionate <span className="fw-bold text-info">Full Stack Developer</span>{" "}
              who loves building interactive and modern web applications.
            </p>
            <div className="mt-4">
              <Button variant="primary" size="lg" className="me-3 mb-2">
                View Projects
              </Button>
              <Button variant="outline-light" size="lg" className="mb-2">
                Contact Me
              </Button>
            </div>
          </Col>

          <Col md={6} className="text-center">
            <Image src="/rach.jpeg" alt="Rachana Profile" fluid />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;
