import { useContent } from "../../lib/content";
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
              I studied Electronics and Telecommunication Engineering at IGIT
              Sarang, and spent most of it closer to signals and circuits than to
              servers. My thesis used gradient boosting to optimise solar panel
              tilt angles.
            </p>
            <p>
              I joined Deloitte in October 2024 on the data side. I moved Python
              ETL onto Spark and Databricks, fixed jobs that scan up to 2.6
              billion rows, and built an agentic AI platform on Amazon Bedrock.
              I also took ownership of releases, the branching strategy and
              CI/CD, because deploying had taken thirty minutes of somebody&rsquo;s
              afternoon. I am one person who builds the data and AI systems and
              also ships them.
            </p>

            <h3>What I&rsquo;m doing now</h3>
            <p>
              Going deeper on agentic AI and data platforms at work. Outside work I
              keep running this site, Circuit Breaker, as a production lab:
              Terraform, Kubernetes and a real release pipeline that I operate end
              to end.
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
                route I took. This site implements the software version around
                every call it makes to AWS, and shows the state of each breaker on
                the infrastructure page.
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
