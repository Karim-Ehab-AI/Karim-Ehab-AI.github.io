import React from "react";
import Card from "react-bootstrap/Card";
import { FiGithub, FiPlay, FiExternalLink } from "react-icons/fi";

function ProjectCards(props) {
  return (
    <Card className="project-card-view">
      <div className="project-img-frame">
        <div className="project-window">
          <div className="project-window-bar" aria-hidden="true">
            <span className="project-window-dot" />
            <span className="project-window-dot" />
            <span className="project-window-dot" />
            {props.appLabel && (
              <span className="project-window-title">{props.appLabel}</span>
            )}
          </div>
          <Card.Img
            variant="top"
            src={props.imgPath}
            alt={props.title}
            loading="lazy"
            decoding="async"
            className="project-card-img"
          />
        </div>
      </div>

      <Card.Body className="project-card-body">
        <Card.Title className="project-card-title">{props.title}</Card.Title>

        {props.metrics && props.metrics.length > 0 && (
          <div className="project-metrics">
            {props.metrics.map((metric) => (
              <span className="project-metric-pill" key={metric.label}>
                <span className="project-metric-value">{metric.value}</span>
                <span className="project-metric-label">{metric.label}</span>
              </span>
            ))}
          </div>
        )}

        {props.points && props.points.length > 0 ? (
          <ul className="project-points tabular-nums">
            {props.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        ) : (
          <Card.Text style={{ color: "var(--text-secondary)", flexGrow: 1 }}>
            {props.description}
          </Card.Text>
        )}

        <div style={{ marginTop: "auto", display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {props.ghLink && (
            <a
              href={props.ghLink}
              target="_blank"
              rel="noreferrer"
              className="btn-unslop-primary"
            >
              <FiGithub size={16} />
              <span>GitHub</span>
            </a>
          )}

          {props.demoLink && (
            <a
              href={props.demoLink}
              target="_blank"
              rel="noreferrer"
              className={props.ghLink ? "btn-unslop-secondary" : "btn-unslop-primary"}
            >
              {props.isYoutube ? <FiPlay size={16} /> : <FiExternalLink size={16} />}
              <span>Demo</span>
            </a>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;
