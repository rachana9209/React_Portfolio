import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"; // ✅ icons
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section">
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>
            <h2 className="text-center fw-bold mb-4">Contact Me</h2>
            <p className="text-center text-muted mb-5">
              Have a project in mind or just want to say hi? Fill out the form below 
              or reach me directly at <span className="fw-bold text-primary">bhilarerachana07@gmail.com</span>.
            </p>

            {/* Contact Form */}
            <Form>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Your message..." required />
              </Form.Group>

              <div className="text-center mb-4">
                <Button variant="primary" type="submit" size="lg">
                  Send Message
                </Button>
              </div>
            </Form>

            {/* Social Links */}
            <div className="text-center social-icons">
              <a href="https://github.com/yourgithub" target="_blank" rel="noopener noreferrer">
                <FaGithub size={32} />
              </a>
              <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noopener noreferrer">
                <FaLinkedin size={32} />
              </a>
              <a href="mailto:bhilarerachana07@gmail.com">
                <FaEnvelope size={32} />
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;
