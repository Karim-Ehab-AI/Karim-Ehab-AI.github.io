import React from "react";
import Card from "react-bootstrap/Card";
import { FiGithub, FiPlay, FiExternalLink } from "react-icons/fi";

function ProjectCards(props) {
  return (
    <Card className="project-card-view">
      <div className="project-img-frame">
        <Card.Img
          variant="top"
          src={props.imgPath}
          alt={props.title}
          loading="lazy"
          decoding="async"
          className="project-card-img"
        />
      </div>

      <Card.Body className="project-card-body">
        <Card.Title className="project-card-title">{props.title}</Card.Title>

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
