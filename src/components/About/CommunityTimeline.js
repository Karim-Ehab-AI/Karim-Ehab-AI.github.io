import React from "react";
import { FiUsers, FiCalendar, FiMapPin, FiMic, FiVideo } from "react-icons/fi";

function CommunityTimeline() {
  const activities = [
    {
      role: "AI Speaker",
      company: "IEEE",
      date: "Nov 2026",
      location: "Benha University",
      icon: <FiMic size={16} />,
      points: [
        "Represented the AI track at a tech event for 300+ students, covering AI career paths, real-world applications, and productivity workflows.",
      ],
    },
    {
      role: "AI Content Creator",
      company: "YouTube (@Karim-Ehab-AI)",
      date: "Dec 2025 – Present",
      location: "Online",
      icon: <FiVideo size={16} />,
      points: [
        "Publishing in-depth technical video content covering AI, Machine Learning, Deep Learning, LLMs, RAG architectures, and vector databases.",
        "Sharing practical tutorials to empower the developer community in building production-ready AI applications.",
      ],
    },
    {
      role: "Head of AI",
      company: "Google Developer Group on Campus (GDG)",
      date: "Sep 2025 – Aug 2026",
      location: "Benha University",
      icon: <FiUsers size={16} />,
      points: [
        "Led AI workshops and practical projects for 35+ regular attendees across ML, NLP, LLMs, and Generative AI workflows.",
        "Mentored aspiring developers and coordinated technical hands-on sessions on modern AI architectures.",
      ],
    },
  ];

  return (
    <div className="timeline-container">
      <div className="timeline-line"></div>
      {activities.map((act, index) => (
        <div className="timeline-item" key={index}>
          <div className="timeline-dot">{act.icon}</div>
          <div className="timeline-card">
            <div className="timeline-header-row">
              <div>
                <div className="timeline-role">{act.role}</div>
                <div className="timeline-company">{act.company}</div>
              </div>
              <div className="timeline-meta">
                <span className="timeline-meta-item">
                  <FiCalendar size={12} /> {act.date}
                </span>
                <span className="timeline-meta-item">
                  <FiMapPin size={12} /> {act.location}
                </span>
              </div>
            </div>

            <ul className="timeline-desc tabular-nums">
              {act.points.map((point, pIdx) => (
                <li key={pIdx}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CommunityTimeline;
