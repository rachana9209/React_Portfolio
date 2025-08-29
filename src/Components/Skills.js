import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaReact, FaPython, FaDatabase, FaBootstrap, FaGithub, FaHtml5 } from "react-icons/fa";
import "./Skills.css";

function Skills() {
  const skills = [
    { name: "React.js", icon: <FaReact />, level: "Advanced" },
    { name: "Python", icon: <FaPython />, level: "Advanced" },
    { name: "ASP.NET Core MVC", icon: <FaDatabase />, level: "Intermediate" },
    { name: "HTML + CSS ", icon: <FaHtml5 />, level: "Advanced" },
    { name: "Bootstrap", icon: <FaBootstrap />, level: "Advanced" },
    { name: "Git & GitHub", icon: <FaGithub />, level: "Proficient" },
  ];

  return (
    <section className="skills-section py-5">
      <Container>
        <h2 className="text-center fw-bold mb-5 neon-text">My Skills</h2>
        <Row>
          {skills.map((skill, index) => (
            <Col key={index} md={4} className="mb-4">
              <Card className="skill-card shadow-lg text-center">
                <Card.Body>
                  <div className="skill-icon">{skill.icon}</div>
                  <Card.Title>{skill.name}</Card.Title>
                  <Card.Text>{skill.level}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Skills;
