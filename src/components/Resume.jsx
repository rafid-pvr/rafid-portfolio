import content from '../content';
import Reveal from './Reveal';

export default function Resume() {
  return (
    <section id="resume" className="section resume">
      <Reveal className="container resume-card">
        <div>
          <p className="mono eyebrow">04 — Resume</p>
          <h2>The full record, <em>in one page.</em></h2>
          <p className="muted">BBA · University of Calicut · Tally certificate · Languages: {content.languages}</p>
        </div>
        <a className="btn btn-gold" href={content.contact.resume} download="Mohammed_Rafid_Resume.pdf">Download resume <span aria-hidden="true">↓</span></a>
      </Reveal>
    </section>
  );
}
