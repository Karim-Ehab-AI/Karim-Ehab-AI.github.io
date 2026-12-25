import React from "react";
import { Container } from "react-bootstrap";
import Github from "./Github";
import Techstack from "./Techstack";
import ExperienceTimeline from "./ExperienceTimeline";
import Education from "./Education";
import CommunityTimeline from "./CommunityTimeline";

function About() {
  return (
    <Container fluid className="page-section">
      <Container>
        <div className="page-header">
          <h1 className="page-title">About</h1>
          <p className="page-subtitle">
            Engineering experience, technical stack, education, and community work
          </p>
        </div>

        {/* 1. Experience */}
        <section className="about-block">
          <h2 className="block-heading">
            <span className="section-index">01</span>
            <span>Experience</span>
          </h2>
          <p className="block-subtitle">
            Engineering internships, traineeships, and production AI development
          </p>
          <ExperienceTimeline />
        </section>

        {/* 2. Skills */}
        <section className="about-block">
          <h2 className="block-heading">
            <span className="section-index">02</span>
            <span>Technical stack</span>
          </h2>
          <p className="block-subtitle">
            Core technologies, AI frameworks, and vector databases used in production
          </p>
          <Techstack />
        </section>

        {/* 3. Education */}
        <section className="about-block">
          <h2 className="block-heading">
            <span className="section-index">03</span>
            <span>Education</span>
          </h2>
          <Education />
        </section>

        {/* 4. Community and Volunteer */}
        <section className="about-block">
          <h2 className="block-heading">
            <span className="section-index">04</span>
            <span>Community &amp; speaking</span>
          </h2>
          <p className="block-subtitle">
            Leadership roles, technical workshops, and educational content creation
          </p>
          <CommunityTimeline />
        </section>

        {/* 5. Days I Code */}
        <section className="about-block">
          <h2 className="block-heading">
            <span className="section-index">05</span>
            <span>GitHub activity</span>
          </h2>
          <Github />
        </section>
      </Container>
    </Container>
  );
}

export default About;
