import React from "react";
import "./solutions.css";

const abilitiesData = [
  {
    num: "01",
    title: "Predict",
    desc: "Reads patterns in demand, behaviour and seasons before they happen.",
    punchline: "The right thing is ready before they ask.",
  },
  {
    num: "02",
    title: "Personalise",
    desc: "Learns each person's needs and preferences over time.",
    punchline: "Every experience feels made for them.",
  },
  {
    num: "03",
    title: "Automate",
    desc: "Runs the routine - scheduling, matching, billing, follow-ups - without manual effort.",
    punchline: "Things just happen, quickly and correctly.",
  },
  {
    num: "04",
    title: "Optimise",
    desc: "Finds the best route, price, stock level or allocation in real time.",
    punchline: "Less waiting, less waste, fairer value.",
  },
  {
    num: "05",
    title: "Protect",
    desc: "Spots fraud, risk and anomalies the moment they appear.",
    punchline: "Trust in every transaction and every visit.",
  },
];

function Solutions() {
  return (
    <div className="solutions-page">
      <section className="sol-hero">
        <span className="sol-tag">SOLUTIONS · POWERED BY AI</span>
        <h1>
          We don&apos;t add AI to industries.
          <br />
          We rebuild them around it.
        </h1>
        <p className="sol-lead">
          From the farm to the front door, from a family&apos;s savings to a
          city&apos;s services - S3 Datacom brings intelligence into the
          everyday systems people depend on, so they work faster, fairer and
          smarter.
        </p>
        <a href="#build" className="sol-cta-btn">
          Build with us ↗
        </a>
      </section>

      <section className="sol-abilities">
        <div className="sol-abilities-head">
          <span className="sol-tag">Intelligence inside every solution</span>
          <h2>Five things our AI does - in every industry we touch.</h2>
          <p>
            Every S3 solution carries the same intelligent core. Whatever the
            sector, it gives each solution five abilities that conventional
            systems simply don&apos;t have.
          </p>
        </div>

        <div className="sol-cards-grid">
          {abilitiesData.map((item) => (
            <div key={item.num} className="sol-card">
              <div className="sol-card-top">
                <span className="sol-diamond">◇ {item.num}</span>
                <h3>{item.title}</h3>
                <p className="sol-card-desc">{item.desc}</p>
              </div>
              <p className="sol-card-punch">{item.punchline}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Solutions;
