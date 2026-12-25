import React, { useState, useEffect, useRef } from "react";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import { FiExternalLink, FiZoomIn, FiAward } from "react-icons/fi";

function CertificateCards({ img, title, issuer, date, description, link, icon, priority = false }) {
  const [showModal, setShowModal] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgContainerRef = useRef(null);

  useEffect(() => {
    if (priority || shouldLoad || !imgContainerRef.current) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "450px 0px",
        threshold: 0.01,
      }
    );

    observer.observe(imgContainerRef.current);
    return () => observer.disconnect();
  }, [priority, shouldLoad]);

  return (
    <>
      <Card className="certificate-card">
        {img && (
          <div
            ref={imgContainerRef}
            className="certificate-img-container"
            onClick={() => setShowModal(true)}
            style={{ minHeight: "200px" }}
          >
            {shouldLoad && (
              <img
                src={img}
                alt={title}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                onLoad={() => setIsLoaded(true)}
                className="certificate-img"
                style={{ opacity: isLoaded ? 1 : 0 }}
              />
            )}
            <span className="certificate-preview-badge" aria-hidden="true">
              <FiZoomIn size={12} />
              <span>Preview</span>
            </span>
          </div>
        )}

        <Card.Body className="certificate-card-body">
          <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
            <div style={{ color: "var(--text-muted)", marginTop: "3px", flexShrink: 0, display: "inline-flex" }}>
              {icon || <FiAward size={16} />}
            </div>
            <div style={{ flexGrow: 1, minWidth: 0 }}>
              <Card.Title className="certificate-title">{title}</Card.Title>
              <div className="certificate-meta mono">
                <span className="certificate-issuer">{issuer}</span>
                {date && ` · ${date}`}
              </div>
            </div>
          </div>

          {description && (
            <Card.Text className="certificate-desc">{description}</Card.Text>
          )}

          <div style={{ marginTop: "auto", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {img && (
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="btn-unslop-secondary btn-sm-control"
              >
                <FiZoomIn size={15} />
                <span>Preview</span>
              </button>
            )}

            {link && (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="btn-unslop-primary btn-sm-control"
              >
                <FiExternalLink size={15} />
                <span>Verify</span>
              </a>
            )}
          </div>
        </Card.Body>
      </Card>

      {img && (
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          size="lg"
          centered
          contentClassName="certificate-modal-content"
        >
          <Modal.Header
            closeButton
            closeVariant="white"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderBottom: "1px solid var(--border-hairline)",
              color: "var(--text-primary)",
            }}
          >
            <Modal.Title style={{ fontSize: "16px", fontWeight: 500 }}>{title}</Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ backgroundColor: "var(--bg-deepest)", textAlign: "center", padding: "16px" }}>
            <img
              src={img}
              alt={title}
              style={{
                maxWidth: "100%",
                maxHeight: "80vh",
                objectFit: "contain",
                borderRadius: "6px",
              }}
            />
          </Modal.Body>
          {link && (
            <Modal.Footer
              style={{
                backgroundColor: "var(--bg-surface)",
                borderTop: "1px solid var(--border-hairline)",
                justifyContent: "space-between",
              }}
            >
              <span style={{ color: "var(--accent)", fontSize: "14px", fontWeight: 500 }}>{issuer}</span>
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="btn-unslop-primary btn-sm-control"
              >
                <FiExternalLink size={15} />
                <span>Verify official credential</span>
              </a>
            </Modal.Footer>
          )}
        </Modal>
      )}
    </>
  );
}

export default CertificateCards;
