"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

/* ── Typing animation hook ── */
function useTypingAnimation(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const delay = deleting ? speed / 2 : speed;
    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx((w) => (w + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

/* ── Counter animation hook ── */
function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, start]);
  return count;
}

/* ── Intersection observer hook ── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Services", "Experience", "Projects", "Contact"];

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, transition: "all 0.3s ease", background: scrolled ? "rgba(15,23,42,0.95)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(99,102,241,0.15)" : "none" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <a href="#" style={{ textDecoration: "none" }}>
          <span style={{ fontSize: 20, fontWeight: 700, background: "linear-gradient(135deg,#6366F1,#22C55E)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>AQ</span>
        </a>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="hide-mobile">
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>)}
          <a href="mailto:adnanqureshi148@gmail.com" style={{ background: "linear-gradient(135deg,#6366F1,#4F46E5)", color: "#fff", padding: "8px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>Hire Me</a>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: 8, display: "none" }} className="show-mobile" aria-label="Toggle menu">
          <div style={{ width: 22, height: 2, background: "#E2E8F0", marginBottom: 5, borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
          <div style={{ width: 22, height: 2, background: "#E2E8F0", marginBottom: 5, borderRadius: 2, opacity: menuOpen ? 0 : 1 }} />
          <div style={{ width: 22, height: 2, background: "#E2E8F0", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
        </button>
      </div>
      {menuOpen && (
        <div style={{ background: "rgba(15,23,42,0.98)", padding: "16px 24px 24px", borderBottom: "1px solid rgba(99,102,241,0.15)" }}>
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{ display: "block", padding: "12px 0", color: "#94A3B8", textDecoration: "none", fontSize: 15, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>{l}</a>)}
          <a href="mailto:adnanqureshi148@gmail.com" style={{ display: "inline-block", marginTop: 16, background: "linear-gradient(135deg,#6366F1,#4F46E5)", color: "#fff", padding: "10px 24px", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>Hire Me</a>
        </div>
      )}
    </nav>
  );
}

/* ════════════════════════════════════════
   HERO
═══════════════════════════════════════ */
function Hero() {
  const typed = useTypingAnimation(["Technical Lead", "Solutions Architect", "Cloud Strategist", "DevOps Engineer", "Consulting Partner"]);

  const pillars = [
    { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, label: "Security-First", sub: "Every system hardened by design" },
    { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>, label: "Always Efficient", sub: "Cost-conscious in every decision" },
    { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>, label: "Built to Scale", sub: "Systems that grow with your business" },
    { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>, label: "Dependable", sub: "99.9% uptime, zero surprises" },
  ];

  return (
    <section id="about" className="mesh-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 80, paddingBottom: 60 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 60, alignItems: "center" }}>

          {/* LEFT — text, centered vertically with avatar */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div className="available-badge" style={{ marginBottom: 28, display: "inline-flex", alignSelf: "flex-start" }}>
              <span className="available-dot" />
              Available for consulting
            </div>
            <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.6rem)", fontWeight: 800, lineHeight: 1.15, marginBottom: 16, color: "#E2E8F0" }}>
              Hi, I&apos;m <span className="gradient-text">Adnan Qureshi</span>
            </h1>
            <div style={{ fontSize: "clamp(1.1rem,2.5vw,1.5rem)", fontWeight: 600, color: "#94A3B8", marginBottom: 24, minHeight: "2rem" }}>
              <span style={{ color: "#6366F1" }}>{typed}</span>
              <span style={{ animation: "blink 1s step-end infinite", color: "#6366F1" }}>|</span>
            </div>
            <p style={{ fontSize: 17, lineHeight: 1.75, color: "#94A3B8", marginBottom: 36, maxWidth: 560 }}>
              I build systems that cut costs, handle millions of users, and keep running no matter what.
              With 5+ years leading engineering teams and architecting cloud infrastructure, I turn complex
              technical challenges into clean, scalable solutions — fast.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 40 }}>
              {pillars.map((p) => (
                <div key={p.label} style={{ display: "flex", alignItems: "flex-start", gap: 12, background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 12, padding: "14px 16px", transition: "all 0.3s ease" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(99,102,241,0.4)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(99,102,241,0.1)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(99,102,241,0.15)"; (e.currentTarget as HTMLDivElement).style.background = "rgba(99,102,241,0.05)"; }}
                >
                  <div style={{ flexShrink: 0, marginTop: 2 }}>{p.icon}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#E2E8F0", marginBottom: 3 }}>{p.label}</div>
                    <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.4 }}>{p.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="#contact" className="btn-primary">Get in Touch</a>
              <a href="#projects" className="btn-secondary">View My Work</a>
            </div>
          </div>

          {/* RIGHT — avatar, vertically centered via grid alignItems */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
            {/* Glow */}
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(34,197,94,0.08) 55%, transparent 75%)", filter: "blur(48px)", pointerEvents: "none" }} />
            <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 380 }}>
              <div style={{ position: "relative", aspectRatio: "3/4" }}>
                <Image
                  src="/hero-avatar.png"
                  alt="Adnan Qureshi"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  style={{ objectFit: "contain", objectPosition: "center bottom", WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 65%, transparent 100%)" }}
                  priority
                />
              </div>
              <div style={{ textAlign: "center", marginTop: -16, position: "relative", zIndex: 2 }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#E2E8F0" }}>Adnan Qureshi</div>
                <div style={{ fontSize: 13, color: "#6366F1", marginTop: 4, fontWeight: 500 }}>Technical Lead · Solutions Architect</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════
   IMPACT METRICS
═══════════════════════════════════════ */
function ImpactMetrics() {
  const { ref, inView } = useInView();
  const metrics = [
    { value: 53, suffix: "%", label: "AWS Cost Reduction", sub: "Slashed cloud bill at scale", color: "#22C55E" },
    { value: 200, suffix: "K+", label: "Users Served", sub: "Production systems at peak", color: "#6366F1" },
    { value: 5, suffix: "+", label: "Years Experience", sub: "Leading engineering teams", color: "#8b5cf6" },
    { value: 99.9, suffix: "%", label: "Uptime SLA", sub: "Zero-downtime deployments", color: "#22C55E" },
  ];
  return (
    <section ref={ref} style={{ padding: "80px 0", background: "var(--bg-card)", borderTop: "1px solid rgba(99,102,241,0.1)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {metrics.map((m) => <MetricItem key={m.label} {...m} start={inView} />)}
        </div>
      </div>
    </section>
  );
}

function MetricItem({ value, suffix, label, sub, color, start }: { value: number; suffix: string; label: string; sub: string; color: string; start: boolean }) {
  const isDecimal = value % 1 !== 0;
  const count = useCountUp(isDecimal ? Math.floor(value) : value, 2000, start);
  const display = isDecimal ? `${count}.9` : `${count}`;
  return (
    <div className="metric-card animate-counter-in" style={{ opacity: start ? 1 : 0 }}>
      <div style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color, marginBottom: 8, fontVariantNumeric: "tabular-nums" }}>{display}{suffix}</div>
      <div style={{ fontSize: 15, fontWeight: 600, color: "#E2E8F0", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 13, color: "#64748b" }}>{sub}</div>
    </div>
  );
}

/* ════════════════════════════════════════
   SERVICES
═══════════════════════════════════════ */
function Services() {
  const services = [
    { icon: "☁️", title: "Cloud Architecture", desc: "Design and implement scalable, cost-optimized AWS/GCP/Azure infrastructure. Cut your cloud bill while improving performance.", tags: ["AWS", "Terraform", "CDK"], color: "#6366F1" },
    { icon: "⚡", title: "Performance Engineering", desc: "Identify bottlenecks and build systems that handle 10x traffic spikes without breaking a sweat.", tags: ["Load Testing", "Caching", "CDN"], color: "#22C55E" },
    { icon: "🔒", title: "Security Hardening", desc: "Implement zero-trust architectures, IAM policies, encryption at rest/transit, and compliance frameworks.", tags: ["Zero-Trust", "SOC2", "OWASP"], color: "#8b5cf6" },
    { icon: "🚀", title: "Rapid Deployment", desc: "CI/CD pipelines, containerization, and IaC that gets your product to production in minutes, not weeks.", tags: ["Docker", "Kubernetes", "GitHub Actions"], color: "#22C55E" },
    { icon: "🧩", title: "Microservices Design", desc: "Break monoliths into maintainable, independently deployable services with the right communication patterns.", tags: ["Event-Driven", "gRPC", "REST"], color: "#f59e0b" },
    { icon: "🤝", title: "Technical Consulting", desc: "Architecture reviews, technology selection, team mentoring, and strategic technical roadmaps for your business.", tags: ["Advisory", "Roadmap", "Mentoring"], color: "#6366F1" },
  ];
  return (
    <section id="services" style={{ padding: "100px 0" }} className="mesh-bg">
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: 16 }}>What I Do</div>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#E2E8F0", marginBottom: 16 }}>Services & <span className="gradient-text">Expertise</span></h2>
          <p style={{ fontSize: 17, color: "#64748b", maxWidth: 520, margin: "0 auto" }}>From architecture to deployment, I handle the full technical stack so you can focus on your business.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {services.map((s) => <ServiceCard key={s.title} {...s} />)}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, desc, tags, color }: { icon: string; title: string; desc: string; tags: string[]; color: string }) {
  return (
    <div className="card" style={{ padding: 28 }}>
      <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}18`, border: `1px solid ${color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 20 }}>{icon}</div>
      <h3 style={{ fontSize: 17, fontWeight: 700, color: "#E2E8F0", marginBottom: 10 }}>{title}</h3>
      <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.65, marginBottom: 18 }}>{desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{tags.map((t) => <span key={t} className="tag" style={{ fontSize: 11 }}>{t}</span>)}</div>
    </div>
  );
}

/* ════════════════════════════════════════
   EXPERIENCE
═══════════════════════════════════════ */
function Experience() {
  const jobs = [
    { role: "Technical Lead", company: "Confidential (Enterprise Client)", period: "2023 — Present", desc: "Led a 6-person engineering team building a multi-tenant SaaS platform. Architected microservices migration from monolith. Reduced AWS costs by 53% through Reserved Instances, right-sizing, and caching strategies.", tags: ["AWS", "Node.js", "PostgreSQL", "Kubernetes"] },
    { role: "Senior Backend Engineer", company: "FinTech Startup", period: "2021 — 2023", desc: "Designed and implemented real-time payment processing pipeline handling 50K transactions/day. Built fraud detection service with <100ms latency. Scaled from 10K to 200K active users.", tags: ["Node.js", "Redis", "Kafka", "AWS Lambda"] },
    { role: "Backend Engineer", company: "E-Commerce Platform", period: "2020 — 2021", desc: "Built product catalog search using Elasticsearch, cutting search latency by 80%. Implemented checkout flow handling Black Friday traffic spikes (10x normal load).", tags: ["Elasticsearch", "Node.js", "MongoDB", "Docker"] },
    { role: "Software Engineer", company: "Software Agency", period: "2019 — 2020", desc: "Delivered 12+ client projects ranging from REST APIs to full-stack web apps. Introduced CI/CD pipelines, reducing deployment time from 2 hours to 8 minutes.", tags: ["React", "Node.js", "MySQL", "CI/CD"] },
  ];
  return (
    <section id="experience" style={{ padding: "100px 0", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: 16 }}>Career</div>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#E2E8F0" }}>Work <span className="gradient-text">Experience</span></h2>
        </div>
        <div style={{ position: "relative", paddingLeft: 32 }}>
          <div className="timeline-line" />
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {jobs.map((j, i) => <ExperienceItem key={i} {...j} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ role, company, period, desc, tags }: { role: string; company: string; period: string; desc: string; tags: string[] }) {
  return (
    <div style={{ position: "relative" }}>
      <div className="timeline-dot" />
      <div className="card" style={{ padding: 28, marginLeft: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
          <div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: "#E2E8F0", marginBottom: 4 }}>{role}</h3>
            <div style={{ fontSize: 14, color: "#6366F1", fontWeight: 500 }}>{company}</div>
          </div>
          <span className="tag-green tag" style={{ fontSize: 12 }}>{period}</span>
        </div>
        <p style={{ fontSize: 14, color: "#94A3B8", lineHeight: 1.7, marginBottom: 16 }}>{desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{tags.map((t) => <span key={t} className="tag" style={{ fontSize: 11 }}>{t}</span>)}</div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   SKILLS
═══════════════════════════════════════ */
function Skills() {
  const categories = [
    { title: "Cloud & Infrastructure", color: "#6366F1", skills: ["AWS (EC2, ECS, Lambda, RDS, S3, CloudFront)", "GCP / Azure", "Terraform / CDK", "Kubernetes / EKS", "Docker", "Serverless"] },
    { title: "Backend & APIs", color: "#22C55E", skills: ["Node.js / TypeScript", "Python / FastAPI", "PostgreSQL / MySQL", "MongoDB / DynamoDB", "Redis / ElastiCache", "GraphQL / REST / gRPC"] },
    { title: "DevOps & Reliability", color: "#22C55E", skills: ["GitHub Actions / GitLab CI", "Prometheus / Grafana", "ELK Stack", "PagerDuty / OpsGenie", "ArgoCD", "Chaos Engineering"] },
    { title: "Architecture Patterns", color: "#8b5cf6", skills: ["Microservices", "Event-Driven (Kafka / SQS)", "CQRS / Event Sourcing", "Domain-Driven Design", "Zero-Trust Security", "Multi-Region HA"] },
  ];
  return (
    <section id="skills" style={{ padding: "100px 0", background: "var(--bg-card)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: 16 }}>Tech Stack</div>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#E2E8F0" }}>Skills & <span className="gradient-text">Technologies</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
          {categories.map((cat) => (
            <div key={cat.title} className="card" style={{ padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: cat.color }} />
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#E2E8F0" }}>{cat.title}</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{cat.skills.map((s) => <span key={s} className="skill-badge">{s}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════
   PROJECTS
═══════════════════════════════════════ */
function Projects() {
  const projects = [
    { title: "Multi-Tenant SaaS Platform", desc: "Architected a scalable SaaS platform serving 200K+ users with isolated tenant data, auto-scaling, and 99.9% uptime. Reduced infrastructure costs by 53% post-migration.", tags: ["AWS", "Node.js", "PostgreSQL", "Kubernetes"], badge: "Cost Saved 53%", badgeColor: "#22C55E", impact: "200K+ users · 53% cost reduction" },
    { title: "Real-Time Payment Pipeline", desc: "Built a high-throughput payment processing system handling 50K transactions/day with sub-100ms fraud detection and zero-downtime deployments.", tags: ["Kafka", "Redis", "Node.js", "AWS Lambda"], badge: "50K txn/day", badgeColor: "#6366F1", impact: "<100ms latency · 99.99% reliability" },
    { title: "Zero-Downtime Migration", desc: "Led the migration of a legacy monolith to microservices for a fintech company — no downtime, no data loss. Deployed using blue/green strategy with automated rollback.", tags: ["Docker", "CI/CD", "Node.js", "PostgreSQL"], badge: "0 Downtime", badgeColor: "#8b5cf6", impact: "12 services · 3-month delivery" },
    { title: "E-Commerce Search Engine", desc: "Designed a sub-50ms product search for 2M+ SKUs using Elasticsearch with intelligent ranking, faceting, and autocomplete. Increased conversion rate by 28%.", tags: ["Elasticsearch", "Node.js", "Redis", "AWS"], badge: "<50ms Search", badgeColor: "#22C55E", impact: "2M+ SKUs · +28% conversion" },
  ];
  return (
    <section id="projects" style={{ padding: "100px 0", background: "var(--bg-primary)" }} className="mesh-bg">
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: 16 }}>Portfolio</div>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#E2E8F0" }}>Featured <span className="gradient-text">Projects</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
          {projects.map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, desc, tags, badge, badgeColor, impact }: { title: string; desc: string; tags: string[]; badge: string; badgeColor: string; impact: string }) {
  return (
    <div className="card" style={{ padding: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: "#E2E8F0", flex: 1, paddingRight: 12 }}>{title}</h3>
        <span style={{ background: `${badgeColor}18`, border: `1px solid ${badgeColor}40`, color: badgeColor, padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0 }}>{badge}</span>
      </div>
      <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.7, marginBottom: 16 }}>{desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>{tags.map((t) => <span key={t} className="tag" style={{ fontSize: 11 }}>{t}</span>)}</div>
      <div style={{ fontSize: 12, color: "#6366F1", fontWeight: 600, paddingTop: 12, borderTop: "1px solid rgba(99,102,241,0.1)" }}>📊 {impact}</div>
    </div>
  );
}

/* ════════════════════════════════════════
   CONSULTING CTA
═══════════════════════════════════════ */
function ConsultingCTA() {
  const offers = [
    { title: "Architecture Review", desc: "2-hour deep dive into your system — get a prioritized list of improvements and cost-saving opportunities.", price: "From $500" },
    { title: "Sprint Consulting", desc: "Embedded with your team for a week. Ship features, unblock engineers, and leave a stronger codebase behind.", price: "From $3,000/wk" },
    { title: "Fractional CTO", desc: "Ongoing technical leadership for startups that need senior guidance without the full-time salary.", price: "Custom" },
  ];
  return (
    <section style={{ padding: "100px 0", background: "var(--bg-card)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: 16 }}>Consulting</div>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#E2E8F0", marginBottom: 16 }}>Work With Me <span className="gradient-text">Directly</span></h2>
          <p style={{ fontSize: 17, color: "#64748b", maxWidth: 520, margin: "0 auto" }}>No agencies, no middlemen. You get me — senior engineer with production experience across 12+ industries.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 48 }}>
          {offers.map((o) => (
            <div key={o.title} className="card" style={{ padding: 28, textAlign: "center" }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#E2E8F0", marginBottom: 12 }}>{o.title}</h3>
              <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.65, marginBottom: 20 }}>{o.desc}</p>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#6366F1" }}>{o.price}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <a href="https://calendly.com/adnanqureshi148" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: 16, padding: "14px 40px" }}>
            📅 Book a Free 30-min Consultation
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 13, color: "#64748b" }}>or reach out directly</span>
            <a href="mailto:adnanqureshi148@gmail.com" style={{ fontSize: 13, color: "#6366F1", textDecoration: "none", fontWeight: 500 }}>adnanqureshi148@gmail.com</a>
          </div>
          <p style={{ fontSize: 13, color: "#64748b" }}>Response within 24 hours · No commitment required</p>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════
   CONTACT
═══════════════════════════════════════ */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `Portfolio Contact: ${form.name}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error("Failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" style={{ padding: "100px 0", background: "var(--bg-primary)" }} className="mesh-bg">
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: 16 }}>Get In Touch</div>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, color: "#E2E8F0", marginBottom: 16 }}>Let&apos;s Build <span className="gradient-text">Something Great</span></h2>
          <p style={{ fontSize: 17, color: "#64748b", maxWidth: 480, margin: "0 auto" }}>Have a project in mind? Want to cut your cloud bill? Let&apos;s talk.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 48, alignItems: "start" }}>
          {/* Left */}
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#E2E8F0", marginBottom: 24 }}>Contact Details</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <ContactRow href="mailto:adnanqureshi148@gmail.com" icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>} label="Email" value="adnanqureshi148@gmail.com" accent="#6366F1" />
              <ContactRow href="https://www.linkedin.com/in/adnan-qureshi-19944a158" icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="#6366F1"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>} label="LinkedIn" value="linkedin.com/in/adnan-qureshi-19944a158" accent="#6366F1" />
              <ContactRow href="https://calendly.com/adnanqureshi148" icon={<span style={{ fontSize: 20, lineHeight: 1 }}>📅</span>} label="Free Consultation" value="Book a 30-min call on Calendly" accent="#22C55E" green />
            </div>
            <div style={{ marginTop: 28, padding: 20, borderRadius: 12, background: "rgba(34,197,94,0.05)", border: "1px solid rgba(34,197,94,0.2)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22C55E", animation: "pulse-glow 2s ease-in-out infinite" }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#4ADE80" }}>Currently Available</span>
              </div>
              <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.5 }}>Open to consulting engagements, fractional CTO roles, and interesting full-time opportunities.</p>
            </div>
          </div>

          {/* Right — form */}
          <div className="glass-bright" style={{ padding: 32, borderRadius: 20 }}>
            {status === "sent" ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#E2E8F0", marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ fontSize: 14, color: "#64748b" }}>I&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {status === "error" && (
                  <div style={{ marginBottom: 20, padding: "12px 16px", borderRadius: 8, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171", fontSize: 14 }}>
                    Failed to send. Please email directly: adnanqureshi148@gmail.com
                  </div>
                )}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#94A3B8", marginBottom: 8 }}>Your Name *</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Smith" className="form-input" />
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#94A3B8", marginBottom: 8 }}>Email Address *</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@company.com" className="form-input" />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#94A3B8", marginBottom: 8 }}>Message *</label>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project or challenge..." className="form-input" />
                </div>
                <button type="submit" disabled={status === "sending"} className="btn-primary" style={{ width: "100%", justifyContent: "center", opacity: status === "sending" ? 0.7 : 1 }}>
                  {status === "sending" ? "Sending..." : "Send Message →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ href, icon, label, value, accent, green }: { href: string; icon: React.ReactNode; label: string; value: string; accent: string; green?: boolean }) {
  const bg = green ? "rgba(34,197,94,0.05)" : "rgba(99,102,241,0.05)";
  const border = green ? "rgba(34,197,94,0.2)" : "rgba(99,102,241,0.15)";
  const bgHover = green ? "rgba(34,197,94,0.1)" : "rgba(99,102,241,0.1)";
  const borderHover = green ? "rgba(34,197,94,0.4)" : "rgba(99,102,241,0.4)";
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
      style={{ display: "flex", alignItems: "center", gap: 16, textDecoration: "none", padding: 16, borderRadius: 12, background: bg, border: `1px solid ${border}`, transition: "all 0.2s ease" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = bgHover; (e.currentTarget as HTMLAnchorElement).style.borderColor = borderHover; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = bg; (e.currentTarget as HTMLAnchorElement).style.borderColor = border; }}
    >
      <div style={{ width: 42, height: 42, borderRadius: 10, background: `${accent}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 14, color: green ? "#4ADE80" : "#E2E8F0", fontWeight: 500 }}>{value}</div>
      </div>
    </a>
  );
}

/* ════════════════════════════════════════
   FOOTER
═══════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{ background: "var(--bg-card)", borderTop: "1px solid rgba(99,102,241,0.1)", padding: "40px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div>
          <span style={{ fontSize: 18, fontWeight: 700, background: "linear-gradient(135deg,#6366F1,#22C55E)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Adnan Qureshi</span>
          <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Technical Lead · Solutions Architect</div>
        </div>
        <div style={{ fontSize: 13, color: "#64748b" }}>© {new Date().getFullYear()} Adnan Qureshi. Built with Next.js &amp; TypeScript.</div>
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { label: "Email", href: "mailto:adnanqureshi148@gmail.com" },
            { label: "Calendly", href: "https://calendly.com/adnanqureshi148" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/adnan-qureshi-19944a158" },
          ].map(({ label, href }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
              style={{ color: "#64748b", textDecoration: "none", fontSize: 13, transition: "color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#6366F1"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#64748b"; }}
            >{label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ════════════════════════════════════════
   ROOT COMPONENT
═══════════════════════════════════════ */
export default function Portfolio() {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
      <Navbar />
      <main>
        <Hero />
        <ImpactMetrics />
        <Services />
        <Experience />
        <Skills />
        <Projects />
        <ConsultingCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
