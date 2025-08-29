import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./Education.css";

function Education() {
  const educationData = [
    {
      degree: "B.Sc (ECS)",
      institution: "Shriram Institute of Information Technology Paniv, Solapur University",
      year: "2022 - 2025",
      details: "Focused on Computer Science, Software Development, and Database Systems.",
    },
    {
      degree: "HSC (Science)",
      institution: "Sadashivrao Mane Vidyalaya Akluj",
      year: "2020 - 2022",
      details: "Specialized in Mathematics and Computer Science. ",
    },
     {
      degree: "SSC ",
      institution: "Jijamata Kanya Prashala Akluj",
      year: "2019 - 2020",
      details: "Specialized in Mathematics,Sanskrit and Computer Science.",
    },
  ];

  return (
    <section className="education-section py-5">
      <Container>
        <h2 className="text-center fw-bold mb-5 neon-text">Education</h2>
        <Row>
          {educationData.map((edu, index) => (
            <Col key={index} md={6} className="mb-4">
              <Card className="education-card shadow-lg">
                <Card.Body>
                  <Card.Title>{edu.degree}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    {edu.institution} | {edu.year}
                  </Card.Subtitle>
                  <Card.Text>{edu.details}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Education;
