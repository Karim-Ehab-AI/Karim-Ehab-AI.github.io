import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import CertificateCards from "./CertificateCards";
import { FiAward, FiBookmark, FiLayers } from "react-icons/fi";

// Section 1 Images
import ai103Img from "../../Assets/Certificates/ai-103.png";
import orangeHackathonImg from "../../Assets/Certificates/orange-hackathon-top5.png";
import evaHackathonImg from "../../Assets/Certificates/eva-hackathon-top20.jpg";
import depiVoucherImg from "../../Assets/Certificates/depi-top5-voucher.png";
import depiTeamleaderImg from "../../Assets/Certificates/depi-teamleader.png";
import depiHonorShieldImg from "../../Assets/Certificates/depi-honor-shield.jpg";
import deeplearningRagImg from "../../Assets/Certificates/deeplearning-rag.png";
import aiAgentArchImg from "../../Assets/Certificates/ai-agent-architecture.png";
import developingLlmLangchainImg from "../../Assets/Certificates/developing-llm-langchain.png";
import ragWithLangchainImg from "../../Assets/Certificates/rag-with-langchain.png";
import mlopsPractitionerImg from "../../Assets/Certificates/mlops-practitioner.png";
import depiCompletionImg from "../../Assets/Certificates/depi-completion.png";
import ntiNlpImg from "../../Assets/Certificates/nti-nlp.png";
import depiBusinessEnglishImg from "../../Assets/Certificates/depi-business-english.png";

// Section 2 Images - Specialized & MS Learn Paths
import buildingRagChatbotsImg from "../../Assets/Certificates/building-rag-chatbots.png";
import msLearnGenAiImg from "../../Assets/Certificates/ms-learn-genai.png";
import msLearnAgentsImg from "../../Assets/Certificates/ms-learn-agents.png";
import msLearnNlpImg from "../../Assets/Certificates/ms-learn-nlp.png";
import msLearnCvImg from "../../Assets/Certificates/ms-learn-cv.png";
import pineconeVdbImg from "../../Assets/Certificates/pinecone-vdb.png";
import introLlmsImg from "../../Assets/Certificates/intro-llms.png";
import gdgInstructorImg from "../../Assets/Certificates/gdg-instructor.png";
import zewailCityImg from "../../Assets/Certificates/zewail-city.png";
import mlAlgorithms365Img from "../../Assets/Certificates/365-ml-algorithms.png";
import mlPreprocessing365Img from "../../Assets/Certificates/365-ml-preprocessing.png";

// Section 3 Images
import containerizationImg from "../../Assets/Certificates/containerization.png";
import cloudComputingImg from "../../Assets/Certificates/cloud-computing.png";
import datacampSupervisedImg from "../../Assets/Certificates/datacamp-supervised-learning.png";
import datacampTreeImg from "../../Assets/Certificates/datacamp-tree-models.png";
import intermediateGitImg from "../../Assets/Certificates/intermediate-git.png";
import introGitImg from "../../Assets/Certificates/intro-git.png";
import oopPythonImg from "../../Assets/Certificates/oop-python.png";
import databaseFundamentalsImg from "../../Assets/Certificates/database-fundamentals.png";
import datacampStatsImg from "../../Assets/Certificates/datacamp-statistics.png";

function Certificates() {
  const [activeFilter, setActiveFilter] = useState("all");

  const section1Featured = [
    {
      img: ai103Img,
      title: "Azure AI Apps and Agents Developer Associate (AI-103)",
      issuer: "Microsoft",
      date: "Oct 2026",
      link: "https://learn.microsoft.com/en-us/users/karimehab-6229/credentials/fd5c204ef53b9e9e",
      icon: <FiAward size={16} />,
      description:
        "Official Microsoft certification validating expertise in designing and implementing AI apps and agentic workflows using Azure AI Foundry, Azure AI Search, Document Intelligence, and OpenAI / LLM frameworks.",
    },
    {
      img: orangeHackathonImg,
      title: "Top 5 Winner, Orange AI Hackathon",
      issuer: "Orange Egypt",
      icon: <FiAward size={16} />,
      description:
        "Ranked Top 5 (4th Place) among 35+ competing teams (with up to 5 members each) as a solo developer with the AI First-Aid Assistant project.",
    },
    {
      img: evaHackathonImg,
      title: "Top 20 Finalist, EVA AI Hackathon",
      issuer: "EVA Cosmetics",
      icon: <FiAward size={16} />,
      description:
        "Top 20 finalist among 1,500+ participants nationwide in the EVA AI Hackathon, earning an AI Engineering internship at EVA Cosmetics.",
    },
    {
      img: depiVoucherImg,
      title: "Top 5 National Winners, Microsoft Exam Voucher",
      issuer: "DEPI & Microsoft",
      icon: <FiAward size={16} />,
      description:
        "Awarded Microsoft Exam Voucher for leading a 5-member team that achieved Top 5 ranking nationally across Egypt in the Machine Learning track.",
    },
    {
      img: depiTeamleaderImg,
      title: "Leadership Excellence: Outstanding Team Leader",
      issuer: "Digital Egypt Pioneers Initiative (DEPI)",
      icon: <FiAward size={16} />,
      description:
        "Awarded Leadership Excellence after being selected as one of the top outstanding Team Leaders throughout the entire 6-month DEPI training program.",
    },
    {
      img: depiHonorShieldImg,
      title: "Honor Shield & Award of Excellence",
      issuer: "Global Knowledge",
      icon: <FiAward size={16} />,
      description:
        "Award of honor for excellence and leading our team to achieve top national ranking across DEPI Machine Learning track teams.",
    },
  ];

  const section2Specialized = [
    // Major specializations & intensive programs
    {
      img: deeplearningRagImg,
      title: "Retrieval-Augmented Generation (RAG)",
      issuer: "DeepLearning.AI",
      date: "May 2026",
      link: "https://www.coursera.org/account/accomplishments/verify/QJSVX0QD35VT",
      icon: <FiBookmark size={16} />,
      description:
        "Hands-on implementation of vector databases, hybrid dense/sparse retrieval, query translation, and automated evaluation using RAGAS.",
    },
    {
      img: aiAgentArchImg,
      title: "AI Agent Architecture",
      issuer: "365 Data Science",
      date: "Nov 2026",
      link: "https://learn.365datascience.com/certificates/CC-DCC353E7A2/",
      icon: <FiBookmark size={16} />,
      description:
        "Designing autonomous AI agent architectures, tool-calling workflows, memory management, reasoning loops, and multi-agent orchestration.",
    },
    {
      img: mlopsPractitionerImg,
      title: "MLOps Practitioner Certificate",
      issuer: "MLOps MENA",
      date: "Oct 2026",
      link: "https://mlopsmena.com/tools/verify-certificate/?code=MLOPS-01-2026-00084",
      icon: <FiBookmark size={16} />,
      description:
        "Practical implementation of machine learning operations, model deployment, monitoring pipelines, and CI/CD for AI systems.",
    },
    {
      img: depiCompletionImg,
      title: "Machine Learning Engineer Track Completion",
      issuer: "DEPI, Ministry of Communications (MCIT)",
      date: "Apr 2024 – Oct 2024",
      icon: <FiBookmark size={16} />,
      description:
        "Graduated from the Digital Egypt Pioneers Initiative (DEPI) Machine Learning track after 6 months of comprehensive training in ML, Deep Learning, NLP, CV, and Azure.",
    },
    {
      img: ntiNlpImg,
      title: "NLP & Generative AI Summer Training",
      issuer: "National Telecommunications Institute (NTI)",
      date: "Jul 2025",
      icon: <FiBookmark size={16} />,
      description:
        "Intensive training in Natural Language Processing, LLMs, RAG, and Agentic AI with hands-on applications using Hugging Face, crewAI, and LangChain.",
    },
    // Applied LLM, RAG & vector database courses
    {
      img: ragWithLangchainImg,
      title: "Retrieval Augmented Generation (RAG) with LangChain",
      issuer: "DataCamp",
      date: "Dec 2026",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/b616190739969ffab4dfb87040a296561d733af0?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
      icon: <FiBookmark size={16} />,
      description:
        "Implementing end-to-end RAG pipelines with LangChain including document loaders, chunking strategies, vector stores, and retrieval optimization.",
    },
    {
      img: developingLlmLangchainImg,
      title: "Developing LLM Applications with LangChain",
      issuer: "DataCamp",
      date: "Dec 2026",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/986d836f8e789adf090d8a732ea6161b1e323362?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
      icon: <FiBookmark size={16} />,
      description:
        "Building production-ready LLM applications with LangChain, covering prompt templates, chains, structured outputs, and model integration.",
    },
    {
      img: buildingRagChatbotsImg,
      title: "Building RAG Chatbots for Technical Documentation",
      issuer: "DataCamp",
      date: "Dec 2026",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/project/54324fcb-83b5-4129-a64c-68bb2669650a?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
      icon: <FiBookmark size={16} />,
    },
    {
      img: pineconeVdbImg,
      title: "Vector Databases with Pinecone",
      issuer: "DataCamp",
      date: "May 2026",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/10fa7c3cab1cbe3956e040654e274775228f6103",
      icon: <FiBookmark size={16} />,
    },
    // Microsoft Azure learning paths
    {
      img: msLearnAgentsImg,
      title: "Develop AI Agents on Azure",
      issuer: "Microsoft Learn",
      link: "https://learn.microsoft.com/en-us/users/karimehab-6229/achievements/y4uuq7br",
      icon: <FiBookmark size={16} />,
    },
    {
      img: msLearnGenAiImg,
      title: "Develop Generative AI Apps in Azure",
      issuer: "Microsoft Learn",
      link: "https://learn.microsoft.com/en-us/users/karimehab-6229/achievements/qlxlckge",
      icon: <FiBookmark size={16} />,
    },
    {
      img: msLearnNlpImg,
      title: "Develop Natural Language Solutions in Azure",
      issuer: "Microsoft Learn",
      link: "https://learn.microsoft.com/en-us/users/karimehab-6229/achievements/h2g9gjx8",
      icon: <FiBookmark size={16} />,
    },
    {
      img: msLearnCvImg,
      title: "Develop Computer Vision Solutions with Microsoft Foundry",
      issuer: "Microsoft Learn",
      link: "https://learn.microsoft.com/en-us/users/karimehab-6229/achievements/u7lvez73",
      icon: <FiBookmark size={16} />,
    },
    // Technical leadership, training & core LLM/ML courses
    {
      img: introLlmsImg,
      title: "Introduction to Large Language Models (LLMs)",
      issuer: "365 Data Science",
      date: "Nov 2025",
      link: "https://learn.365datascience.com/certificates/CC-AF6585B1BB/",
      icon: <FiBookmark size={16} />,
    },
    {
      img: mlAlgorithms365Img,
      title: "Machine Learning Algorithms",
      issuer: "365 Data Science",
      date: "Nov 2024",
      link: "https://learn.365datascience.com/certificates/CC-3DECEA8270/",
      icon: <FiBookmark size={16} />,
    },
    {
      img: mlPreprocessing365Img,
      title: "Machine Learning Preprocessing",
      issuer: "365 Data Science",
      date: "Nov 2024",
      link: "https://learn.365datascience.com/certificates/CC-89FD015503/",
      icon: <FiBookmark size={16} />,
    },
    {
      img: gdgInstructorImg,
      title: "Head of AI & Technical Instructor",
      issuer: "Google Developer Groups (Benha University)",
      date: "2025 – 2026",
      icon: <FiAward size={16} />,
    },
    {
      img: zewailCityImg,
      title: "Zewail City Technical Training Program",
      issuer: "Zewail City of Science & Technology",
      link: "https://www.checkcertificates.com/certifications/?csrfmiddlewaretoken=2qupb00ZtjUK04xpHIS61hTDAPRLldIOWIsgN60xUePuGvkLz6EyYrxE05zQLxNs&peko=ZIN0482",
      icon: <FiBookmark size={16} />,
    },
  ];

  const section3Mini = [
    {
      img: containerizationImg,
      title: "Containerization & Virtualization",
      issuer: "DataCamp",
      date: "Jul 2026",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/ae051f460b8557427c68712ea0396e505d309742?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
      icon: <FiLayers size={16} />,
    },
    {
      img: cloudComputingImg,
      title: "Understanding Cloud Computing",
      issuer: "DataCamp",
      date: "Feb 2025",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/96b399e28d32e2a1f017ad7781ff7c241ab2ccee",
      icon: <FiLayers size={16} />,
    },
    {
      img: datacampSupervisedImg,
      title: "Supervised Learning with scikit-learn",
      issuer: "DataCamp",
      date: "Dec 2024",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/f9c934df44dcb677686da63a04cf8be25d7e991d",
      icon: <FiLayers size={16} />,
    },
    {
      img: datacampTreeImg,
      title: "Tree-Based Models in Python",
      issuer: "DataCamp",
      date: "Feb 2025",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/ea2cc026d7f17507ef1c427e926b6523c9c14910",
      icon: <FiLayers size={16} />,
    },
    {
      img: intermediateGitImg,
      title: "Intermediate Git",
      issuer: "DataCamp",
      date: "Jun 2026",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/276f2346ff57432a3aef8496dbe269642a335867",
      icon: <FiLayers size={16} />,
    },
    {
      img: introGitImg,
      title: "Introduction to Git",
      issuer: "DataCamp",
      date: "Jun 2026",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/10e00a5009cca74d899711d3ddab37440b03a248?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
      icon: <FiLayers size={16} />,
    },
    {
      img: oopPythonImg,
      title: "Object-Oriented Programming in Python",
      issuer: "DataCamp",
      date: "Dec 2025",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/13ecac4991a19f90af7552368ea07704e3c9b222",
      icon: <FiLayers size={16} />,
    },
    {
      img: databaseFundamentalsImg,
      title: "Fundamentals of Databases",
      issuer: "Mahara-Tech",
      link: "https://maharatech.gov.eg/mod/customcert/verify_certificate.php?code=4VT7Dqrks7&qrcode=1",
      icon: <FiLayers size={16} />,
    },
    {
      img: datacampStatsImg,
      title: "Introduction to Statistics in Python",
      issuer: "DataCamp",
      date: "Dec 2024",
      link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/7b866eb026655105779b1dfd5bd7fae43607165a",
      icon: <FiLayers size={16} />,
    },
    {
      img: depiBusinessEnglishImg,
      title: "Business English Track Certificate",
      issuer: "DEPI & Berlitz",
      icon: <FiLayers size={16} />,
      description:
        "Completed professional Business English communication track as part of the DEPI scholarship program.",
    },
  ];

  const totalCount =
    section1Featured.length + section2Specialized.length + section3Mini.length;

  const showSection1 = activeFilter === "all" || activeFilter === "featured";
  const showSection2 = activeFilter === "all" || activeFilter === "specialized";
  const showSection3 = activeFilter === "all" || activeFilter === "mini";

  return (
    <Container fluid className="page-section">
      <Container>
        <div className="page-header">
          <h1 className="page-title">Certifications &amp; achievements</h1>
          <p className="page-subtitle">
            Verified credentials, competition awards, and specialized technical milestones
          </p>
        </div>

        {/* Filter Navigation Buttons */}
        <div className="cert-filter-container">
          <button
            type="button"
            className={`cert-filter-btn ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}
          >
            <span>All credentials</span>
            <span className="cert-filter-count">{totalCount}</span>
          </button>
          <button
            type="button"
            className={`cert-filter-btn ${activeFilter === "featured" ? "active" : ""}`}
            onClick={() => setActiveFilter("featured")}
          >
            <span>Honors &amp; awards</span>
            <span className="cert-filter-count">{section1Featured.length}</span>
          </button>
          <button
            type="button"
            className={`cert-filter-btn ${activeFilter === "specialized" ? "active" : ""}`}
            onClick={() => setActiveFilter("specialized")}
          >
            <span>Specialized AI</span>
            <span className="cert-filter-count">{section2Specialized.length}</span>
          </button>
          <button
            type="button"
            className={`cert-filter-btn ${activeFilter === "mini" ? "active" : ""}`}
            onClick={() => setActiveFilter("mini")}
          >
            <span>Foundations</span>
            <span className="cert-filter-count">{section3Mini.length}</span>
          </button>
        </div>

        {/* Section 1: Featured Honors */}
        {showSection1 && (
          <div style={{ marginBottom: "48px" }}>
            <div className="cert-section-header">
              <span className="cert-section-header-icon">
                <FiAward size={18} />
              </span>
              <span>Featured honors &amp; top achievements</span>
            </div>
            <Row className="g-4">
              {section1Featured.map((cert, index) => (
                <Col md={6} lg={4} key={index}>
                  <CertificateCards
                    img={cert.img}
                    title={cert.title}
                    issuer={cert.issuer}
                    date={cert.date}
                    description={cert.description}
                    link={cert.link}
                    icon={cert.icon}
                    priority={index < 3}
                  />
                </Col>
              ))}
            </Row>
          </div>
        )}

        {/* Section 2: Specialized AI & Programs */}
        {showSection2 && (
          <div style={{ marginBottom: "48px" }}>
            <div className="cert-section-header">
              <span className="cert-section-header-icon">
                <FiBookmark size={18} />
              </span>
              <span>Specialized AI courses &amp; programs</span>
            </div>
            <Row className="g-4">
              {section2Specialized.map((cert, index) => (
                <Col md={6} lg={4} key={index}>
                  <CertificateCards
                    img={cert.img}
                    title={cert.title}
                    issuer={cert.issuer}
                    date={cert.date}
                    description={cert.description}
                    link={cert.link}
                    icon={cert.icon}
                    priority={activeFilter === "specialized" && index < 3}
                  />
                </Col>
              ))}
            </Row>
          </div>
        )}

        {/* Section 3: Mini-Courses */}
        {showSection3 && (
          <div style={{ marginBottom: "32px" }}>
            <div className="cert-section-header">
              <span className="cert-section-header-icon">
                <FiLayers size={18} />
              </span>
              <span>Foundational &amp; mini-courses</span>
            </div>
            <Row className="g-4">
              {section3Mini.map((cert, index) => (
                <Col md={6} lg={4} key={index}>
                  <CertificateCards
                    img={cert.img}
                    title={cert.title}
                    issuer={cert.issuer}
                    date={cert.date}
                    description={cert.description}
                    link={cert.link}
                    icon={cert.icon}
                    priority={activeFilter === "mini" && index < 3}
                  />
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Container>
    </Container>
  );
}

export default Certificates;
