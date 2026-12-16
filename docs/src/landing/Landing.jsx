import React, { useEffect, useRef, useState } from "react";
import heroImage from "../../CEC_v1.png";
import { TEAM } from "./team.js";
import "./landing.css";

function initials(name) {
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
}

function Person({ person, index }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const { name, role, org, linkedin, photo } = person;
  const Tag = linkedin ? "a" : "div";
  const link = linkedin ? { href: linkedin, target: "_blank", rel: "noreferrer", "aria-label": name + " on LinkedIn" } : {};
  return (
    <Tag className="cg-person cg-reveal" style={{ transitionDelay: index * 0.07 + "s" }} {...link}>
      <div className="cg-photo cg-display">
        {photo && !photoFailed ? <img src={photo} alt={name} onError={() => setPhotoFailed(true)} /> : initials(name)}
        {linkedin && (
          <span className="cg-go">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
          </span>
        )}
      </div>
      <div className="cg-pname cg-display">{name}</div>
      <div className="cg-prole">{role}</div>
      {org && <div className="cg-prole">{org}</div>}
    </Tag>
  );
}

// Public landing page shown before sign-in. `children` holds the sign-in dialog.
export default function Landing({ onSignIn, children }) {
  const gateRef = useRef(null);
  const tiltRef = useRef(null);

  // Fade sections in as they scroll into view.
  useEffect(() => {
    const gate = gateRef.current;
    const reveals = gate.querySelectorAll(".cg-reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("cg-in"));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("cg-in");
          io.unobserve(en.target);
        }
      });
    }, { root: gate, threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function scrollToStory(e) {
    e.preventDefault();
    document.getElementById("cg-story").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function setTilt(rx, ry) {
    const frame = tiltRef.current.querySelector(".cg-frame");
    frame.style.setProperty("--rx", rx + "deg");
    frame.style.setProperty("--ry", ry + "deg");
  }
  function tilt(e) {
    if (e.pointerType !== "mouse") return;
    const r = tiltRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt((-y * 6).toFixed(2), (x * 8).toFixed(2));
  }
  function resetTilt() {
    setTilt(0, 0);
  }

  return (
    <div id="cec-gsi-gate" ref={gateRef}>
      {/* Hero */}
      <section className="cg-hero" id="cg-hero">
        <div className="cg-orb" style={{ top: "-140px", left: "-120px", width: "440px", height: "440px", background: "#10b981" }}></div>
        <div className="cg-orb" style={{ bottom: "-160px", right: "-140px", width: "480px", height: "480px", background: "#0ea5e9", animationDelay: "-8s" }}></div>

        <div className="cg-brand"><div className="cg-wrap">
          <span className="cg-brand-in cg-rise cg-d1">Community Energy Compass</span>
        </div></div>

        <div className="cg-wrap" style={{ width: "100%" }}>
          <div className="cg-hero-grid">
            <div>
              <span className="cg-eyebrow cg-mono cg-rise cg-d1"><i></i>Decision support for equitable, resilient clean energy build-outs</span>
              <h1 className="cg-h1 cg-display cg-rise cg-d2">Explore energy-transition <span className="cg-grad">trade-offs</span> &mdash; fast, transparent, stakeholder-ready</h1>
              <p className="cg-lead cg-rise cg-d3">Turn models into conversations: explore pathways, make trade-offs transparent, and co-create solutions that communities can support.</p>
              <div className="cg-rise cg-d4">
                <div className="cg-signin">
                  <button type="button" className="cg-signin-btn" onClick={onSignIn}>Sign in</button>
                  <a className="cg-link-btn" href="#cg-story" onClick={scrollToStory}>Learn more &darr;</a>
                </div>
                <p className="cg-note">Access is limited to approved users. Sign in with your registered email address. You'll stay signed in for this browser session.</p>
              </div>
            </div>

            <div className="cg-frame-wrap cg-rise cg-d3" ref={tiltRef} onPointerMove={tilt} onPointerLeave={resetTilt}>
              <div className="cg-float">
                <div className="cg-frame"><img src={heroImage} alt="CEC conceptual framework" /></div>
              </div>
            </div>
          </div>
        </div>

        <a className="cg-cue cg-mono" href="#cg-story" onClick={scrollToStory}>
          Scroll
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </a>
      </section>

      {/* Story */}
      <section className="cg-story" id="cg-story">
        <div className="cg-wrap">
          <div className="cg-story-head cg-reveal">
            <div className="cg-kicker cg-mono">About the platform</div>
            <h2 className="cg-h2 cg-display">From models to decisions communities can trust.</h2>
          </div>

          <article className="cg-chap cg-chap-grid">
            <div className="cg-reveal">
              <div className="cg-num cg-display">01</div>
              <h3 className="cg-ch-title cg-display">What is CEC?</h3>
              <p className="cg-ch-body">Community Energy Compass (CEC) is an interactive tool for exploring different ways to meet energy goals. It brings together power system planning results and information about local impacts so communities can compare options across cost, land use, jobs, emissions, and other priorities. Rather than presenting one preferred plan, CEC helps users see the choices and trade-offs available to them.</p>
            </div>
            <div className="cg-reveal">
              <div className="cg-story-frame"><img src={heroImage} alt="CEC conceptual framework" /></div>
            </div>
          </article>

          <article className="cg-chap cg-chap-grid cg-top">
            <div className="cg-reveal cg-sticky-col">
              <div className="cg-num cg-display">02</div>
              <h3 className="cg-ch-title cg-display">Methodological footing</h3>
              <p className="cg-ch-body">CEC starts with a power system model that identifies a least-cost plan under a defined set of assumptions and constraints. Modeling to Generate Alternatives (MGA) then searches for other plans that meet those constraints at similar cost. Where supported, Modeling to Generate Continuous Alternatives (MGCA) lets users explore combinations of those plans. The resulting portfolios provide a structured way to examine trade-offs, rather than treating any one modeled plan as a prediction.</p>
            </div>

            <div className="cg-reveal cg-refs-col">
              <div className="cg-refs-title cg-mono">Research behind CEC</div>
              <ol className="cg-refs">
                <li><a className="cg-ref" href="https://scholar.google.com/citations?view_op=view_citation&amp;hl=en&amp;user=Pm5DMQoAAAAJ&amp;citation_for_view=Pm5DMQoAAAAJ:mB3voiENLucC" target="_blank" rel="noreferrer"><span className="cg-ref-n cg-mono">01</span><span className="cg-ref-body"><span className="cg-ref-t cg-display">Near-optimal energy planning strategies with modeling to generate alternatives to flexibly explore practically desirable options</span><span className="cg-ref-d" style={{ display: "block" }}>Shows how MGA finds near-optimal plans that give planners practical options beyond a single least-cost answer.</span></span><span className="cg-ref-go" aria-hidden="true">↗</span></a></li>
                <li><a className="cg-ref" href="https://scholar.google.com/citations?view_op=view_citation&amp;hl=en&amp;user=Pm5DMQoAAAAJ&amp;citation_for_view=Pm5DMQoAAAAJ:L8Ckcad2t8MC" target="_blank" rel="noreferrer"><span className="cg-ref-n cg-mono">02</span><span className="cg-ref-body"><span className="cg-ref-t cg-display">Measuring exploration: evaluation of modelling to generate alternatives methods in capacity expansion models</span><span className="cg-ref-d" style={{ display: "block" }}>Compares how well different MGA methods explore the range of alternative plans.</span></span><span className="cg-ref-go" aria-hidden="true">↗</span></a></li>
                <li><a className="cg-ref" href="https://scholar.google.com/citations?view_op=view_citation&amp;hl=en&amp;user=Pm5DMQoAAAAJ&amp;cstart=20&amp;pagesize=80&amp;citation_for_view=Pm5DMQoAAAAJ:IWHjjKOFINEC" target="_blank" rel="noreferrer"><span className="cg-ref-n cg-mono">03</span><span className="cg-ref-body"><span className="cg-ref-t cg-display">Modeling to generate continuous alternatives: enabling real-time feasible portfolio generation in convex planning models</span><span className="cg-ref-d" style={{ display: "block" }}>Introduces MGCA, which lets users combine alternative plans into new feasible portfolios in real time.</span></span><span className="cg-ref-go" aria-hidden="true">↗</span></a></li>
                <li><a className="cg-ref" href="https://scholar.google.com/citations?view_op=view_citation&amp;hl=en&amp;user=Pm5DMQoAAAAJ&amp;citation_for_view=Pm5DMQoAAAAJ:0EnyYjriUFMC" target="_blank" rel="noreferrer"><span className="cg-ref-n cg-mono">04</span><span className="cg-ref-body"><span className="cg-ref-t cg-display">Land use trade-offs in decarbonization of electricity generation in the American West</span><span className="cg-ref-d" style={{ display: "block" }}>Examines the land use trade-offs of decarbonizing electricity, which informs CEC's land use comparisons.</span></span><span className="cg-ref-go" aria-hidden="true">↗</span></a></li>
                <li><a className="cg-ref" href="https://scholar.google.com/citations?view_op=view_citation&amp;hl=en&amp;user=Pm5DMQoAAAAJ&amp;citation_for_view=Pm5DMQoAAAAJ:2osOgNQ5qMEC" target="_blank" rel="noreferrer"><span className="cg-ref-n cg-mono">05</span><span className="cg-ref-body"><span className="cg-ref-t cg-display">Leveraging open-source tools for collaborative macro-energy system modeling efforts</span><span className="cg-ref-d" style={{ display: "block" }}>Describes the open-source modeling tools that make this planning work shareable and collaborative.</span></span><span className="cg-ref-go" aria-hidden="true">↗</span></a></li>
              </ol>
            </div>
          </article>
        </div>
      </section>

      {/* Team */}
      <section className="cg-team" id="cg-team">
        <div className="cg-wrap">
          <div className="cg-reveal" style={{ textAlign: "center" }}>
            <div className="cg-kicker cg-mono">The people behind it</div>
            <h2 className="cg-h2 cg-display">Team</h2>
          </div>
          <div className="cg-team-grid">
            {TEAM.map((m, i) => <Person key={m.name} person={m} index={i} />)}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="cg-cta">
        <div className="cg-wrap cg-reveal">
          <h2 className="cg-h2 cg-display">Ready to <span className="cg-grad">explore</span>?</h2>
          <p>Sign in with your registered email to open the portal.</p>
          <button type="button" className="cg-signin-btn" onClick={onSignIn}>Sign in</button>
        </div>
      </section>

      <footer className="cg-foot">
        <div className="cg-wrap">
          <div>Found a bug or have a feature request? Email <a href="mailto:cec-team@communityenergycompass.org">cec-team@communityenergycompass.org</a>.</div>
          <div>&copy; {new Date().getFullYear()} Community Energy Compass. For research &amp; educational use. Results are scenario-specific and depend on data and assumptions.</div>
        </div>
      </footer>

      {children}
    </div>
  );
}
