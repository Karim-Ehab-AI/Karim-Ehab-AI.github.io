import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import pdf from "../../Assets/Karim_Ehab_Resume.pdf";
import { FiDownload } from "react-icons/fi";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(1200);
  const [numPages, setNumPages] = useState(null);

  useEffect(() => {
    setWidth(window.innerWidth);
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function onDocumentLoadSuccess({ numPages: totalPages }) {
    setNumPages(totalPages);
  }

  return (
    <Container fluid className="page-section">
      <Container>
        <div className="resume-toolbar">
          <div>
            <h1 className="page-title" style={{ marginBottom: "4px" }}>Resume</h1>
            <p className="page-subtitle">Curriculum vitae and engineering background</p>
          </div>
          <a
            href={pdf}
            target="_blank"
            rel="noreferrer"
            className="btn-unslop-primary"
          >
            <FiDownload size={16} />
            <span>Download PDF</span>
          </a>
        </div>

        <div className="resume-pages-wrap">
          <Document
            file={pdf}
            onLoadSuccess={onDocumentLoadSuccess}
            className="d-flex flex-column align-items-center"
          >
            {Array.from(new Array(numPages || 1), (_, index) => (
              <div
                key={`page_${index + 1}`}
                className="resume-page-frame"
                style={{ marginBottom: index < (numPages || 1) - 1 ? "24px" : "0" }}
              >
                <Page pageNumber={index + 1} scale={width > 786 ? 1.5 : 0.6} />
              </div>
            ))}
          </Document>
        </div>

        <div className="d-flex justify-content-center" style={{ marginTop: "16px" }}>
          <a
            href={pdf}
            target="_blank"
            rel="noreferrer"
            className="btn-unslop-secondary"
          >
            <FiDownload size={16} />
            <span>Download PDF</span>
          </a>
        </div>
      </Container>
    </Container>
  );
}

export default ResumeNew;
