import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { clearVisit, hostLabel, peekVisit, rememberVisit, shouldAsk, type Visit } from '../lib/hosts';
import { profile } from '../data/profile';
import './visit.css';

type Step = 'ask' | 'yes' | 'no';

/**
 * When a visitor comes back to this tab after opening one of my live sites, ask whether it opened and whether they liked it.
 * Nothing is sent anywhere: the answer only decides what the card says next (a thank-you, or the other address if the site did not load).
 */
export default function VisitFeedback() {
  const [visit, setVisit] = useState<Visit | null>(null);
  const [step, setStep] = useState<Step>('ask');

  useEffect(() => {
    const check = () => {
      if (document.visibilityState !== 'visible') return;
      const v = peekVisit();
      if (shouldAsk(v, Date.now())) { clearVisit(); setStep('ask'); setVisit(v); }
    };
    document.addEventListener('visibilitychange', check);
    window.addEventListener('focus', check);
    return () => { document.removeEventListener('visibilitychange', check); window.removeEventListener('focus', check); };
  }, []);

  useEffect(() => {
    if (!visit) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setVisit(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visit]);

  if (!visit) return null;
  const alt = visit.alt;
  const close = () => setVisit(null);

  return (
    <div className="vf" role="status" aria-live="polite">
      <button type="button" className="vf-close icon-btn" aria-label="Dismiss this message" onClick={close}><X size={16} aria-hidden /></button>
      {step === 'ask' && (
        <>
          <p className="vf-title">Welcome back!</p>
          <p className="vf-text">Did {visit.title} open properly? Do you like it?</p>
          <div className="vf-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setStep('yes')}>Yes, it works</button>
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setStep('no')}>It did not load</button>
          </div>
        </>
      )}
      {step === 'yes' && (
        <>
          <p className="vf-title">Glad you liked it.</p>
          <p className="vf-text">If you have a project in mind, I would be happy to hear about it.</p>
          <div className="vf-actions">
            <a className="btn btn-primary btn-sm" href={`mailto:${profile.email}`}>Email me</a>
            <button type="button" className="btn btn-quiet btn-sm" onClick={close}>Close</button>
          </div>
        </>
      )}
      {step === 'no' && (
        <>
          <p className="vf-title">Sorry about that.</p>
          <p className="vf-text">My projects run on free hosting plans, and a plan can run out of traffic for a while.{alt ? ` The same site is also on ${hostLabel(alt)}.` : ' Please try again in a few minutes.'}</p>
          <div className="vf-actions">
            <a
              className="btn btn-primary btn-sm"
              href={alt ?? visit.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => { rememberVisit({ title: visit.title, url: alt ?? visit.url, alt: alt ? visit.url : undefined }); close(); }}
            >
              {alt ? `Try the ${hostLabel(alt)} version` : 'Try again'}<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button type="button" className="btn btn-quiet btn-sm" onClick={close}>Close</button>
          </div>
        </>
      )}
    </div>
  );
}
