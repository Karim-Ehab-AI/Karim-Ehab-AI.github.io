import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import candidateSearchImg from "../../Assets/Projects/candidate-search.png";
import firstAidImg from "../../Assets/Projects/first-aid.png";

function Projects() {
  const candidateSearchPoints = [
    "Designed and implemented explainable hybrid retrieval with Qdrant, combining semantic and lexical search with recruiter metadata filters and weighted candidate scoring across skills, experience, and education.",
    "Architected a Dockerized microservices system with vendor-agnostic AI interfaces (Factory Design Pattern), integrating structured CV parsing with LangChain, OpenAI API / Azure OpenAI, and Pydantic.",
    "Built a 150-CV / 30-JD evaluation benchmark via a bias-controlled LLM-as-a-Judge tournament; achieved 95.6% Precision@5 and 91.1% NDCG@10 while cutting latency by ~70% (below 2s average) via hashed, indexed skill keys and Redis caching (68% hit rate).",
  ];

  const candidateSearchMetrics = [
    { value: "95.6%", label: "Precision@5" },
    { value: "91.1%", label: "NDCG@10" },
    { value: "<2s", label: "Latency" },
    { value: "68%", label: "Cache hit" },
  ];

  const firstAidPoints = [
    "Built a bilingual First-Aid RAG assistant with Qdrant hybrid dense/sparse retrieval fused via Reciprocal Rank Fusion (RRF), metadata filtering, and Groq Whisper voice query support in both English and Arabic.",
    "Engineered and deployed independent cloud microservices separating GPU-intensive inference workloads for optimal latency, fault isolation, and scalability.",
    "Evaluated on 25 ground-truth queries, achieving ~98% Precision@3, 100% Recall@3, and 96% MRR. Ragas evaluation demonstrated 98% Answer Relevancy and 100% Faithfulness with full test validation using Pytest.",
  ];

  const firstAidMetrics = [
    { value: "98%", label: "Precision@3" },
    { value: "100%", label: "Recall@3" },
    { value: "100%", label: "Faithfulness" },
    { value: "EN / AR", label: "Voice & text" },
  ];

  return (
    <Container fluid className="page-section">
      <Container>
        <div className="page-header">
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">
            Featured AI, hybrid retrieval, and multi-agent systems
          </p>
        </div>

        <Row className="g-4">
          <Col lg={6}>
            <ProjectCard
              imgPath={candidateSearchImg}
              appLabel="ai-recruiter.app"
              title="AI-Powered Candidate Search & Ranking System"
              metrics={candidateSearchMetrics}
              points={candidateSearchPoints}
              demoLink="https://youtu.be/EpmqGmgQxUQ?si=5Xol4pNsQzBI-9q5"
              isYoutube={true}
            />
          </Col>

          <Col lg={6}>
            <ProjectCard
              imgPath={firstAidImg}
              appLabel="medaid-assistant.app"
              title="AI First-Aid Assistant"
              metrics={firstAidMetrics}
              points={firstAidPoints}
              ghLink="https://github.com/Karim-Ehab-AI/AI-First-Aid-Assistant"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
