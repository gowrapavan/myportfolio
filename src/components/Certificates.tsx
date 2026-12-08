import { ExternalLink } from 'lucide-react';
import { certificates, type CertificateKind } from '../data/certificates';
import './lists.css';

const KINDS: CertificateKind[] = ['Virtual internship', 'Certification'];

export default function Certificates() {
  return (
    <section id="accomplishments" className="wrap sec" aria-labelledby="cert-h">
      <div className="sec-head"><h2 id="cert-h">Certificates</h2></div>
      <p className="sec-note">Each row links to the certificate PDF on GitHub.</p>
      <table className="cert">
        <caption className="sr-only">Virtual internships and certifications</caption>
        <thead className="sr-only"><tr><th scope="col">Title</th><th scope="col">Issuer</th><th scope="col">Certificate</th></tr></thead>
        {KINDS.map((k) => {
          const rows = certificates.filter((c) => c.kind === k);
          return (
            <tbody key={k}>
              <tr className="cert-kind"><th colSpan={3} scope="colgroup">{k === 'Certification' ? 'Certifications' : 'Virtual internships'}</th></tr>
              {rows.map((c) => (
                <tr key={c.id} className="cert-row">
                  <th scope="row">{c.title}</th>
                  <td className="cert-issuer">{c.issuer ?? <span aria-hidden="true">–</span>}</td>
                  <td className="cert-link">
                    <a className="link link-quiet" href={c.url} target="_blank" rel="noopener noreferrer">
                      View PDF<ExternalLink className="ext" size={13} aria-hidden /><span className="sr-only"> of {c.title} (opens in a new tab)</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          );
        })}
      </table>
    </section>
  );
}
