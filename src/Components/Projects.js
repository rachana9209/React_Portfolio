import React, { useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Projects.css";

function Projects() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const projectData = [
  {
    title: "Online Job Portal",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    description:
      "A job portal for the IT sector with features like job posting, applications, and profile management. Built with Django Framework.",
    link: "#",
    github: "#",
  },
  {
    title: "Voice Assistant System",
    image:
      "https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A Python-based voice assistant capable of answering queries, opening apps, and automating tasks using speech recognition & AI.",
    link: "#",
    github: "#",
  },
  {
    title: "E-Courses App",
    image:
      "https://images.pexels.com/photos/4144222/pexels-photo-4144222.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "An e-learning platform where students can register, browse courses, and take quizzes. Built with React, Bootstrap, and Firebase backend.",
    link: "#",
    github: "#",
  },
];

  return (
    <section className="projects-section py-5">
      <Container>
        <h2 className="text-center fw-bold mb-5 neon-text">My Projects</h2>
        <Row>
          {projectData.map((project, index) => (
            <Col key={index} md={4} className="mb-4" data-aos="fade-up">
              <Card className="project-card shadow-lg">
                <Card.Img
                  variant="top"
                  src={project.image}
                  alt={project.title}
                  className="project-img"
                />
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  <div className="d-flex justify-content-between">
                    <Button
                      variant="primary"
                      href={project.link}
                      target="_blank"
                    >
                      <FaExternalLinkAlt className="me-2" /> Live Demo
                    </Button>
                    <Button
                      variant="outline-light"
                      href={project.github}
                      target="_blank"
                    >
                      <FaGithub className="me-2" /> GitHub
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Projects;
