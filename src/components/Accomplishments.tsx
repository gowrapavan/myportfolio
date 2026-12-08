import React from 'react';
import { ExternalLink } from 'lucide-react';
import SectionHeader from './SectionHeader';
import './Accomplishments.css';

const Accomplishments: React.FC = () => {
  // Base URL for your GitHub Certificates
  const repoBaseUrl = "https://github.com/gowrapavan/gowrapavan/blob/main";

  const items = [
    {
      id: 1,
      title: "Google AI-ML Virtual Internship",
      issuer: "Google / AICTE",
      desc: "Gained practical experience in Artificial Intelligence and Machine Learning methodologies through a virtual internship program.",
      link: `${repoBaseUrl}/Certificates/Ai-ML-Gowra-Pavan-Kumar.pdf`
    },
    {
      id: 2,
      title: "Salesforce Developer Virtual Internship",
      issuer: "Salesforce",
      desc: "Completed extensive training in the Salesforce ecosystem, focusing on Apex programming, Lightning components, and cloud architecture.",
      link: `${repoBaseUrl}/Certificates/Salesforce_developer_virtual_internship.pdf`
    },
    {
      id: 3,
      title: "Android Developer Virtual Internship",
      issuer: "Google",
      desc: "Hands-on experience in mobile application development using Android Studio, Java/Kotlin, and modern Android development practices.",
      link: `${repoBaseUrl}/Certificates/ANDROID-DEVELOPER-Gowra-Pavan-Kumar.pdf`
    },
    {
      id: 4,
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      desc: "Foundational understanding of AWS Cloud concepts, security, technology, billing, and pricing models.",
      link: `${repoBaseUrl}/Certificates/AWS_Cloud_Practitioner.pdf`
    },
    {
      id: 5,
      title: "Machine Learning with Python",
      issuer: "Technical Certification",
      desc: "Comprehensive course covering ML algorithms, regression, classification, clustering, and sci-kit learn implementation.",
      link: `${repoBaseUrl}/Certificates/Machine_Learning_with_Python.pdf`
    },
    {
      id: 6,
      title: "Python Programming",
      issuer: "Technical Certification",
      desc: "Mastery of Python syntax, data structures, and core programming concepts essential for backend development and automation.",
      link: `${repoBaseUrl}/Certificates/Python_Programming.pdf`
    },
    {
      id: 7,
      title: "Linux Essentials",
      issuer: "Cisco NetAcad",
      desc: "Fundamental concepts of the Linux operating system, command line interface, and open source software licensing.",
      link: `${repoBaseUrl}/Certificates/Linux_Essentials.pdf`
    },
    {
      id: 8,
      title: "Cybersecurity Essentials",
      issuer: "Cisco",
      desc: "Understanding of security principles, technologies, and procedures used to protect networks and data.",
      link: `${repoBaseUrl}/Certificates/Introduction_to_Cybersecurity_certificate_218x1a1227.pdf`
    },
    {
      id: 9,
      title: "JavaScript Essentials 1",
      issuer: "JSE",
      desc: "Core competency in JavaScript programming, including syntax, semantics, and best practices for web development.",
      link: `${repoBaseUrl}/Certificates/JavaScript_Essentials_1_-JSE-_certificate_218x1a1227.pdf`
    }
  ];

  return (
    <div className="certs">
      <div className="certs-inner">
        <SectionHeader title="Certifications" sub="Credentials I've earned. Each one links to its certificate." />

        <div className="certs-grid">
          {items.map((item) => (
            <article key={item.id} className="cert-card">
              <p className="cert-issuer">{item.issuer}</p>
              <h3 className="cert-title">{item.title}</h3>
              <p className="cert-desc">{item.desc}</p>
              <a className="cert-link" href={item.link} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${item.title} (opens in a new tab)`}>
                View certificate <ExternalLink size={14} aria-hidden />
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Accomplishments;
