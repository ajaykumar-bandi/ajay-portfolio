
import React from "react";
import "./Certificates.css";

const certificates = [
  {
    title: "AI Fundamentals",
    issuer: "IBM SkillsBuild",
    file: "AIFundamentalsFoundationsforUnderstandingAI_Badge20260725-21-1pkz0o.pdf",
    category: "Artificial Intelligence",
  },
  {
    title: "Language and Vision in AI",
    issuer: "IBM SkillsBuild",
    file: "AIFundamentalsLanguageandVisioninAI_Badge20260725-21-w825wl.pdf",
    category: "Artificial Intelligence",
  },
  {
    title: "AI Literacy",
    issuer: "IBM SkillsBuild",
    file: "AILiteracy_Badge20260725-21-wj20hd.pdf",
    category: "Artificial Intelligence",
  },
  {
    title: "Generative AI",
    issuer: "IBM SkillsBuild",
    file: "GettingStartedwithGenerativeAI_Badge20260725-21-mtjdtv.pdf",
    category: "Artificial Intelligence",
  },
  {
    title: "Learn Java",
    issuer: "CodeChef",
    file: "ajay_kumar_08-Learn Java.pdf",
    category: "Programming",
  },
  {
    title: "Learn Python Programming",
    issuer: "CodeChef",
    file: "ajay_kumar_08-Learn Python Programming.pdf",
    category: "Programming",
  },
  {
    title: "Learn SQL",
    issuer: "CodeChef",
    file: "ajay_kumar_08-Learn SQL.pdf",
    category: "Database",
  },
  {
    title: "Practice Java",
    issuer: "CodeChef",
    file: "ajay_kumar_08-Practice Java.pdf",
    category: "Programming",
  },
  {
    title: "Getting Started with AI",
    issuer: "AI Training",
    file: "getting started with ai.pdf",
    category: "Artificial Intelligence",
  },
  {
    title: "Cyber Security",
    issuer: "Cyber Security",
    file: "getting strated with cyber security.pdf",
    category: "Cyber Security",
  },
  {
    title: "Exploratory Data Analysis",
    issuer: "Data Analytics",
    file: "exploratory data analysis.pdf",
    category: "Data Analytics",
  },
  {
    title: "Project Management Fundamentals",
    issuer: "Project Management",
    file: "project fundamentals.pdf",
    category: "Professional Skills",
  },
  {
    title: "Cisco Modern AI",
    issuer: "Cisco",
    file: "cisco-modern ai.pdf",
    category: "Artificial Intelligence",
  },
  {
    title: "Gradify tech",
    issuer: "Webinar",
    file: "Participation Certificate B. AJAY KUMAR .pdf",
    category: "Participation",
  },
  {
    title: "Masquerade Hackathon",
    issuer: "Hackathon",
    file: "masquareade hackathon.jpeg",
    image: true,
    category: "Hackathon",
  },
  {
    title: "Intellipaat Certificate",
    issuer: "Intellipaat",
    file: "intellipat.jpeg",
    image: true,
    category: "Achievement",
  },
  {
    title: "Venture Capital",
    issuer: "Venture Capital",
    file: "venture capital.png",
    image: true,
    category: "Achievement",
  },
];

const CertificateCard = ({ certificate, index }) => {
  const folder = "/my%20certificates/";
  const fileUrl = folder + encodeURIComponent(certificate.file);

  return (
    <article className="certificate-card">
      <div className="certificate-preview">
        <span className="certificate-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        {certificate.image ? (
          <img
            src={fileUrl}
            alt={certificate.title}
            loading="lazy"
            className="certificate-image"
          />
        ) : (
          <iframe
            src={`${fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
            title={`${certificate.title} certificate preview`}
            loading="lazy"
            className="certificate-pdf"
          />
        )}

        <div className="preview-overlay">
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${certificate.title}`}
          >
            View Certificate ↗
          </a>
        </div>
      </div>

      <div className="certificate-details">
        <span className="certificate-category">
          {certificate.category}
        </span>

        <h3>{certificate.title}</h3>

        <p className="certificate-issuer">
          <span className="issuer-dot" />
          {certificate.issuer}
        </p>

        <div className="certificate-actions">
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-view"
          >
            Preview <span>↗</span>
          </a>

          <a
            href={fileUrl}
            download={certificate.file}
            className="certificate-download"
          >
            Download <span>↓</span>
          </a>
        </div>
      </div>
    </article>
  );
};

export default function Certificates() {
  return (
    <section className="certificates-showcase">
      <div className="certificate-container">

        <div className="certificate-heading">
          <span className="certificate-eyebrow">
            <span className="status-dot" />
            MY ACHIEVEMENTS
          </span>

          <h2>
            Certificates & <span>Recognition</span>
          </h2>

          <p>
            Every certificate represents a new skill, a learning milestone,
            and another step forward in my journey.
          </p>

          <div className="certificate-stats">
            <div>
              <strong>17</strong>
              <span>Certificates</span>
            </div>

            <div>
              <strong>07+</strong>
              <span>Learning Areas</span>
            </div>

            <div>
              <strong>04+</strong>
              <span>Issuing Platforms</span>
            </div>
          </div>
        </div>

        <div className="certificate-grid">
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={certificate.file}
              certificate={certificate}
              index={index}
            />
          ))}
        </div>

        <p className="certificate-footer-note">
          <span>✦</span> Always learning. Always improving.
        </p>

      </div>
    </section>
  );
}
