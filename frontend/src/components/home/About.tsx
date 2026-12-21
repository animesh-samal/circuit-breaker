import { useContent } from "../../lib/content";
import { STATIC_MODE } from "../../lib/mode";
import Reveal from "../Reveal";
import { SectionHead } from "../SectionHead";

export default function About() {
  const { stats } = useContent();

  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <Reveal>
          <SectionHead eyebrow="About" title="From signals and circuits to" accent="shipping software." />
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-copy">
            <p>
              I&rsquo;m an Analyst in Deloitte&rsquo;s AI &amp; Data practice, with
              2+ years across machine learning, data engineering and DevOps. On
              my team I lead the ML workstream for a healthcare risk platform
              covering 6 US states. I rebuilt the data platform under it. I&rsquo;m
              the deployment lead and code reviewer who ships it.
            </p>
            <p>
              I studied Electronics and Telecommunication Engineering at IGIT
              Sarang, and spent most of it closer to signals and circuits than to
              servers. My thesis used gradient boosting to optimise solar panel
              tilt angles.
            </p>

            <h3>What I&rsquo;m doing now</h3>
            <p>
              Going deeper on machine learning in production and on data platforms at work.{" "}
              {STATIC_MODE
                ? "Outside work I built and ran this site, Circuit Breaker, as a production lab: Terraform, Kubernetes and a real release pipeline, all in the repository."
                : "Outside work I keep running this site, Circuit Breaker, as a production lab: Terraform, Kubernetes and a real release pipeline that I operate end to end."}
            </p>
          </Reveal>

          <Reveal>
            <aside className="card card--static about-aside">
              <p className="card-kicker">Why &ldquo;Circuit Breaker&rdquo;</p>
              <p>
                A circuit breaker is a component that opens a circuit when current
                exceeds a safe threshold, protecting everything downstream. It is
                also the name of a pattern in distributed systems: when a
                dependency starts failing, you stop calling it, because retrying a
                service that is already struggling adds load to the thing you need
                to recover.
              </p>
              <p>
                Same idea, same name, two disciplines &mdash; which is roughly the
                route I took.{" "}
                {STATIC_MODE
                  ? "The software version is implemented around every call the API makes to AWS, and the infrastructure page shows the state of each breaker, here on demo data."
                  : "This site implements the software version around every call it makes to AWS, and shows the state of each breaker on the infrastructure page."}
              </p>
            </aside>
          </Reveal>
        </div>

        <Reveal>
          <ul className="stat-grid" aria-label="At Deloitte">
            {stats.map((s) => (
              <li className="card stat-card" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
