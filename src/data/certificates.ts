/**
 * Single source of truth for certificates and virtual internships.
 * Only the title, issuer and the certificate PDF are shown on the site. The v7 blurbs ("Mastery of Python
 * syntax…") were generic and could not be verified, so they were dropped.
 * `issuer` is left out where it is not known.
 */
const REPO = 'https://github.com/gowrapavan/gowrapavan/blob/main/Certificates';

export type CertificateKind = 'Virtual internship' | 'Certification';

export interface Certificate {
  id: string;
  kind: CertificateKind;
  title: string;
  issuer?: string;
  url: string;
}

export const certificates: Certificate[] = [
  { id: 'google-ai-ml', kind: 'Virtual internship', title: 'Google AI-ML Virtual Internship', issuer: 'Google / AICTE', url: `${REPO}/Ai-ML-Gowra-Pavan-Kumar.pdf` },
  { id: 'salesforce-dev', kind: 'Virtual internship', title: 'Salesforce Developer Virtual Internship', issuer: 'Salesforce', url: `${REPO}/Salesforce_developer_virtual_internship.pdf` },
  { id: 'generative-ai', kind: 'Virtual internship', title: 'Generative AI Virtual Internship', issuer: 'Google Cloud', url: `${REPO}/Generative-AI-Gowra-Pavan-Kumar.pdf` },
  { id: 'aws-cloud-practitioner', kind: 'Virtual internship', title: 'AWS Cloud Practitioner Internship', issuer: 'SmartBridge with APSCHE', url: `${REPO}/AWS_Cloud_Practitioner.pdf` },
  { id: 'android-dev', kind: 'Virtual internship', title: 'Android Developer Virtual Internship', issuer: 'Google', url: `${REPO}/ANDROID-DEVELOPER-Gowra-Pavan-Kumar.pdf` },
  { id: 'ml-python', kind: 'Certification', title: 'Machine Learning with Python', issuer: 'IBM', url: `${REPO}/Machine_Learning_with_Python.pdf` },
  { id: 'linux-essentials', kind: 'Certification', title: 'Linux Essentials', issuer: 'Cisco NetAcad', url: `${REPO}/Linux_Essentials.pdf` },
  { id: 'cybersecurity-essentials', kind: 'Certification', title: 'Cybersecurity Essentials', issuer: 'Cisco', url: `${REPO}/Introduction_to_Cybersecurity_certificate_218x1a1227.pdf` },
  { id: 'js-essentials-1', kind: 'Certification', title: 'JavaScript Essentials 1', issuer: 'JSE', url: `${REPO}/JavaScript_Essentials_1_-JSE-_certificate_218x1a1227.pdf` },
];
