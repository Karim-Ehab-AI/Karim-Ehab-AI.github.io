import React from "react";
import { Row, Col } from "react-bootstrap";
import shoubraLogo from "../../Assets/shoubra-logo.jpg";
import { FiCalendar, FiMapPin, FiAward } from "react-icons/fi";

const coursework = [
  "Software Engineering",
  "Object-Oriented Programming (OOP)",
  "Data Structures & Algorithms",
  "Operating Systems (OS)",
  "Databases",
  "System Analysis & Design",
  "Artificial Intelligence (AI)",
  "Machine Learning (ML)",
  "Deep Learning (DL)",
  "Computer Vision",
  "Large Language Models (LLMs)",
];

function Education() {
  return (
    <div className="education-card">
      <Row className="align-items-center g-4">
        <Col md={2} className="education-logo-container">
          <img
            src={shoubraLogo}
            alt="Faculty of Engineering at Shoubra - Benha University"
            className="education-logo-img img-fluid"
          />
        </Col>

        <Col md={10}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: 500,
              color: "var(--text-primary)",
              margin: "0 0 4px 0",
            }}
          >
            Bachelor of Science in Computer Engineering
          </h3>

          <div
            style={{
              color: "var(--accent)",
              fontWeight: 500,
              marginBottom: "12px",
              fontSize: "15px",
            }}
          >
            Benha University – Faculty of Engineering at Shoubra
          </div>

          <div className="timeline-meta" style={{ marginBottom: "14px" }}>
            <span className="timeline-meta-item">
              <FiCalendar size={12} /> 2022 – 2027
            </span>
            <span className="timeline-meta-item">
              <FiMapPin size={12} /> Cairo, Egypt
            </span>
            <span className="education-honors-badge">
              <FiAward size={12} /> Very Good with Honors
            </span>
          </div>

          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "14px",
              lineHeight: "1.6",
              marginBottom: "8px",
            }}
          >
            Core foundations in Software Engineering and Computer Science, with
            specialization in Artificial Intelligence and Machine Learning systems:
          </p>

          <div className="education-course-tags">
            {coursework.map((course, idx) => (
              <span key={idx} className="education-course-tag">
                {course}
              </span>
            ))}
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default Education;
