import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.png";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center g-4">
          <Col md={8}>
            <h2 className="section-heading">Background</h2>
            <p className="home-about-body">
              I am an <strong>AI Engineer</strong> focused on building scalable,
              evaluation-driven, and reliable AI systems for real-world
              production workloads.
              <br />
              <br />
              I specialize in{" "}
              <strong>
                Python, FastAPI, RAG Systems, and AI Agents
              </strong>, combining applied AI architecture with solid software
              engineering.
              <br />
              <br />
              My core work centers on{" "}
              <strong>
                hybrid retrieval pipelines and multi-agent workflows
              </strong>{" "}
              backed by automated evaluation benchmarks.
              <br />
              <br />
              I hold the{" "}
              <span className="accent-inline">
                Microsoft Certified: Azure AI Apps and Agents Developer
                Associate (AI-103)
              </span>{" "}
              credential and share practical AI engineering walkthroughs as a
              tech speaker, community mentor, and YouTube creator.
            </p>
          </Col>

          <Col md={4} className="home-avatar-wrap">
            <div className="home-avatar-card">
              <img
                src={myImg}
                className="home-avatar-img"
                alt="Karim Ehab"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
