import { CERTIFICATIONS, RECOGNITION } from "../../content/profile";
import { safeHref } from "../../content/site";
import Icon from "../Icons";

/* Certifications and recognition, as two more entries in the experience
 * timeline, so they read the same way as the work and education above them. A
 * certification with a verification link is a link to it; one without is a plain
 * badge (see CERTIFICATIONS in profile.ts). */
export default function Credentials() {
  return (
    <>
      <article className="job" id="certifications">
        <div className="job-when">
          <span className="job-tag">Certifications</span>
        </div>
        <ul className="cert-row" aria-label="Certifications">
          {CERTIFICATIONS.map((c) => {
            const href = safeHref(c.url);
            const body = (
              <>
                <span className="cert-issuer">{c.issuer}</span>
                <span className="cert-name">{c.name}</span>
                {c.code && <span className="cert-code">{c.code}</span>}
                {href && <Icon name="arrow-up-right" size={14} />}
              </>
            );
            return (
              <li key={`${c.issuer}-${c.name}`}>
                {href ? (
                  <a className="cert cert--link" href={href}>
                    {body}
                  </a>
                ) : (
                  <div className="cert">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </article>

      <article className="job">
        <div className="job-when">
          <span className="job-tag">Recognition</span>
        </div>
        <div>
          <h3>{RECOGNITION.title}</h3>
          <p className="job-role">
            {RECOGNITION.by} &middot; &ldquo;{RECOGNITION.theme}&rdquo;
          </p>
          <p className="job-detail">{RECOGNITION.reason}</p>
        </div>
      </article>
    </>
  );
}
