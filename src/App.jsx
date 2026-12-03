import React from "react";
import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Solutions from "./solutions.jsx";
import Contacts from "./contacts.jsx";

function useSectionNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const goToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return goToSection;
}

function Navbar() {
  const goToSection = useSectionNav();

  return (
    <nav className="navbar">
      <div
        className="logo"
        onClick={() => goToSection("home")}
        style={{ cursor: "pointer" }}
      >
        <h3>
          <span>S3</span>
          S3 DATACOM SOLUTIONS
        </h3>
        <br />
        <p>CONNECT · INTEGRATE · TRANSFORM</p>
      </div>

      <ul className="nav-links">
        <li>
          <button
            type="button"
            className="nav-btn-link"
            onClick={() => goToSection("home")}
          >
            Home
          </button>
        </li>
        <li>
          <button
            type="button"
            className="nav-btn-link"
            onClick={() => goToSection("build")}
          >
            What we build
          </button>
        </li>
        <li>
          <button
            type="button"
            className="nav-btn-link"
            onClick={() => goToSection("how")}
          >
            How we build
          </button>
        </li>
        <li>
          <Link to="/solutions">Solutions</Link>
        </li>
        <li>
          <button
            type="button"
            className="nav-btn-link"
            onClick={() => goToSection("insights")}
          >
            Insights
          </button>
        </li>
        <li>
          <button
            type="button"
            className="nav-btn-link"
            onClick={() => goToSection("how")}
          >
            Careers
          </button>
        </li>
      </ul>

      <li className="contact-link">
        <Link to="/contacts">🤝Talk to us</Link>
      </li>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <h1>S3 DATACOM SOLUTIONS</h1>

      <h2>CONNECT · INTEGRATE · TRANSFORM</h2>

      <p>
        AI-driven applications that simplify everyday life for citizens and give
        local businesses the tools to thrive. Built in Hyderabad, India.
      </p>

      <li className="contact-link">
        <Link to="/contacts">🤝Talk to us</Link>
      </li>

      <div className="scroll">SCROLL ↓</div>
      <br />
      <br />
      <div className="highlights-container">
        <div className="highlight-box active">
          <h3>AI-first</h3>
          <p>In every product we build</p>
        </div>

        <div className="highlight-box">
          <h3>Citizens · Vendors</h3>
          <p>The people we build for</p>
        </div>

        <div className="highlight-box">
          <h3>Hyderabad</h3>
          <p>Where we build, India</p>
        </div>

        <div className="highlight-box">
          <h3>Open</h3>
          <p>Training programme intake</p>
        </div>
      </div>
    </section>
  );
}

const commitmentsData = [
  {
    number: "01 / 06",
    title: "Everyday life, simplified",
    description:
      "AI-native applications that take the friction out of what people do every day: finding, comparing, deciding and getting things done in fewer steps.",
    tags: ["Intent-aware search", "Personalised", "Mobile-first"],
  },
  {
    number: "02 / 06",
    title: "Vendors, empowered",
    description:
      "A digital front door for independent businesses, with intelligent tools that give a neighbourhood shop the reach, insight and automation large enterprises take for granted.",
    tags: ["Digital storefronts", "AI assistants", "Demand insight"],
  },
  {
    number: "03 / 06",
    title: "Communities, connected",
    description:
      "Platforms that close the gap between citizens, consumers and the local businesses around them, built on verified identities and earned trust.",
    tags: ["Trusted networks", "Verified participants", "Local discovery"],
  },
  {
    number: "04 / 06",
    title: "Commerce, reimagined",
    description:
      "Marketplaces for high-trust sectors, where the right match between a buyer and a seller, or a person and an opportunity, changes everything.",
    tags: ["Intelligent matching", "Secure transactions", "Verified listings"],
  },
  {
    number: "05 / 06",
    title: "AI in every layer",
    description:
      "Every product is designed AI-first: understanding what people mean, recommending what fits, automating the routine and flagging what looks wrong.",
    tags: ["Recommendation", "Natural language", "Fraud-aware"],
  },
  {
    number: "06 / 06",
    title: "Built for India's scale",
    description:
      "Engineered in Hyderabad for a country of many cities, languages and devices, with security and scale designed in from the first line of code.",
    tags: ["Cloud-native", "Secure by design", "Built to scale"],
  },
];

function WhatWeBuild() {
  return (
    <section className="what-we-build-section" id="build">
      <div className="wwb-header">
        <div className="wwb-header-left">
          <span className="wwb-label">What we build · six commitments</span>
          <h2>Technology that brings people and business closer.</h2>
        </div>

        <div className="wwb-header-right">
          <p>
            S3 Datacom Solutions builds its own AI-driven applications that
            simplify everyday life for citizens and give independent businesses
            the digital strength once reserved for large enterprises. Each
            product narrows the gap between communities, consumers and the
            establishments that serve them.
          </p>
        </div>
      </div>

      <div className="wwb-grid">
        {commitmentsData.map((item) => (
          <div key={item.number} className="wwb-card">
            <div className="wwb-card-top">
              <span className="wwb-card-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>

            <div className="wwb-card-tags">
              {item.tags.map((tag) => (
                <span key={tag} className="wwb-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TrainingProgramme() {
  return (
    <section className="training-section" id="how">
      <div className="training-header">
        <span className="training-label">Training programme · six months</span>
        <h2>Train. Build. Evolve.</h2>
        <p>
          Three months of free training, then a three-month paid internship on
          real projects. Anyone can apply, and the terms are shown up front.
        </p>
      </div>

      <div className="training-phases">
        <div className="phase-box">
          <div className="phase-meta">
            <span className="phase-tag">PHASE 01 / 3 MONTHS</span>
            <span className="phase-badge free">Free</span>
          </div>
          <h3>Training</h3>
          <p>
            Structured learning, engineering habits and guided practice, with
            attendance expectations and regular evaluation. There is no fee.
          </p>
        </div>

        <div className="selection-connector">
          <span>SELECTION</span>
          <div className="connector-arrow">→</div>
        </div>

        <div className="phase-box highlighted">
          <div className="phase-meta">
            <span className="phase-tag">PHASE 02 / 3 MONTHS</span>
            <span className="phase-badge paid">
              Selection-based · ₹15,000 per month
            </span>
          </div>
          <h3>Internship</h3>
          <p>
            Trainees selected on their training performance join a three-month
            internship on real projects, with a stipend of ₹15,000 per month.
            Interns selected at the end of the internship are offered employment
            with S3 Datacom Solutions.
          </p>
        </div>
      </div>

      <section id="insights" className="insights-section">
        <div className="insights-header">
          <div className="insights-header-left">
            <span className="insights-label">
              Insights · signals and thinking
            </span>
            <h2>Ideas for a simpler, smarter everyday.</h2>
          </div>
          <div className="insights-header-right">
            <p>
              Technology articles, company updates, hiring news and career
              guidance from the S3 Datacom Solutions team.
            </p>
          </div>
        </div>

        <div className="insights-grid">
          <article className="insight-card">
            <div className="insight-card-top">
              <span className="insight-meta">Technology insight · 6 min</span>
              <h3>Useful AI starts with strong foundations</h3>
              <p>
                A practical framework for moving from an AI idea to an
                accountable production system.
              </p>
            </div>
            <div className="insight-footer">
              <span className="insight-date">20 Sept 2026</span>
              <a href="#article-1" className="read-link">
                Read article →
              </a>
            </div>
          </article>

          <article className="insight-card">
            <div className="insight-card-top">
              <span className="insight-meta">Technology insight · 5 min</span>
              <h3>From automated tasks to connected operations</h3>
              <p>
                Why isolated scripts create limited value and what changes when
                workflows share context.
              </p>
            </div>
            <div className="insight-footer">
              <span className="insight-date">19 Sept 2026</span>
              <a href="#article-2" className="read-link">
                Read article →
              </a>
            </div>
          </article>
        </div>
      </section>
    </section>
  );
}

function BuildWithUs() {
  return (
    <div className="build-box" id="talk-to-us">
      <p className="small-tag">Build with us</p>
      <h2>Let&apos;s build what&apos;s next.</h2>
      <p className="desc">
        Business owners, partners and investors: we&apos;d like to hear from
        you. We respond within one working day.
      </p>
      <li className="contact-link">
        <Link to="/contacts">Talk to us</Link>
      </li>
    </div>
  );
}

function Footer() {
  const goToSection = useSectionNav();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-brand">
        <h3>S3 DATACOM SOLUTIONS</h3>
        <p className="tagline">CONNECT · INTEGRATE · TRANSFORM</p>
        <p className="copy">© 2026 S3 Datacom Solutions · Hyderabad, India</p>
      </div>

      <ul className="footer-links">
        <li>
          <button
            type="button"
            className="nav-btn-link"
            onClick={() => goToSection("home")}
          >
            Home
          </button>
        </li>
        <li>
          <button
            type="button"
            className="nav-btn-link"
            onClick={() => goToSection("build")}
          >
            What we build
          </button>
        </li>
        <li>
          <button
            type="button"
            className="nav-btn-link"
            onClick={() => goToSection("how")}
          >
            How we build
          </button>
        </li>
        <li>
          <Link to="/solutions">Solutions</Link>
        </li>
        <li className="contact-link">
          <Link to="/contacts">Talk to us</Link>
        </li>
      </ul>

      <div className="footer-right">
        <span className="status-badge">
          <span className="dot"></span> Training Intake Open
        </span>
        <button className="top-btn" onClick={scrollToTop}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <WhatWeBuild />
      <TrainingProgramme />
      <BuildWithUs />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />
        <br />
        <br />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solutions" element={<Solutions />} />

          <Route path="/contacts" element={<Contacts />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
