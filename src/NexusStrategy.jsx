import React, { useState } from "react";

const sections = [
  "ecosystem",
  "industrialServices",
  "industrialProducts",
  "aiTransformation",
  "softwareProducts",
  "oilfieldIndex",
  "orgFlywheel",
];

const sectionLabels = {
  ecosystem: "The Ecosystem",
  industrialServices: "Industrial Services",
  industrialProducts: "Industrial Products",
  aiTransformation: "AI Transformation",
  softwareProducts: "Software Products",
  oilfieldIndex: "Oilfield Index",
  orgFlywheel: "Org & Flywheel",
};

const Pill = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      padding: "7px 16px",
      borderRadius: "8px",
      border: "none",
      background: active ? "#0a7aff" : "#f0f1f4",
      color: active ? "#fff" : "#555a6e",
      fontSize: "12px",
      fontWeight: 600,
      cursor: "pointer",
      transition: "all .15s",
      fontFamily: "'DM Sans', sans-serif",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </button>
);

const Card = ({ children, accent, style }) => (
  <div
    style={{
      background: "#fff",
      borderRadius: "14px",
      padding: "28px",
      boxShadow: "0 1px 4px rgba(0,0,0,.06)",
      borderTop: accent ? `3px solid ${accent}` : undefined,
      ...style,
    }}
  >
    {children}
  </div>
);

const SectionTitle = ({ children, sub }) => (
  <div style={{ marginBottom: sub ? 4 : 18 }}>
    <h2
      style={{
        margin: 0,
        fontSize: sub ? 16 : 22,
        fontWeight: 700,
        color: "#1a1d2e",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {children}
    </h2>
  </div>
);

const Label = ({ children, color }) => (
  <span
    style={{
      display: "inline-block",
      padding: "3px 10px",
      borderRadius: "6px",
      fontSize: "11px",
      fontWeight: 700,
      background: (color || "#0a7aff") + "18",
      color: color || "#0a7aff",
      fontFamily: "'DM Sans', sans-serif",
    }}
  >
    {children}
  </span>
);

const Metric = ({ value, label }) => (
  <div style={{ textAlign: "center" }}>
    <div
      style={{
        fontSize: 28,
        fontWeight: 800,
        color: "#0a7aff",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {value}
    </div>
    <div
      style={{
        fontSize: 11,
        color: "#888",
        marginTop: 2,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {label}
    </div>
  </div>
);

const Divider = () => (
  <div
    style={{
      height: 1,
      background: "#eee",
      margin: "22px 0",
    }}
  />
);

const EngagementCard = ({ title, description, accent }) => (
  <div
    style={{
      background: "#fff",
      borderRadius: "10px",
      padding: "18px",
      borderLeft: `3px solid ${accent || "#0a7aff"}`,
      boxShadow: "0 1px 3px rgba(0,0,0,.05)",
    }}
  >
    <div
      style={{
        fontWeight: 700,
        fontSize: 14,
        color: "#1a1d2e",
        marginBottom: 6,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {title}
    </div>
    <div
      style={{
        fontSize: 12,
        color: "#666",
        lineHeight: 1.5,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {description}
    </div>
  </div>
);

const TransformationPillar = ({ number, title, description }) => (
  <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
    <div
      style={{
        minWidth: 32,
        height: 32,
        borderRadius: "50%",
        background: "#0a7aff",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 14,
        fontWeight: 700,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {number}
    </div>
    <div>
      <div
        style={{
          fontWeight: 700,
          fontSize: 14,
          color: "#1a1d2e",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 12,
          color: "#666",
          lineHeight: 1.5,
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {description}
      </div>
    </div>
  </div>
);

const OrgNode = ({ label, color, sub, small, style }) => (
  <div
    style={{
      background: (color || "#0a7aff") + "14",
      border: `1.5px solid ${color || "#0a7aff"}44`,
      borderRadius: 10,
      padding: small ? "6px 12px" : "10px 16px",
      textAlign: "center",
      fontSize: small ? 11 : 13,
      fontWeight: 700,
      color: color || "#0a7aff",
      fontFamily: "'DM Sans', sans-serif",
      ...style,
    }}
  >
    {label}
    {sub && (
      <div style={{ fontSize: 10, fontWeight: 500, opacity: 0.7, marginTop: 2 }}>
        {sub}
      </div>
    )}
  </div>
);

const VLine = ({ height, color }) => (
  <div
    style={{
      width: 2,
      height: height || 18,
      background: (color || "#0a7aff") + "44",
      margin: "0 auto",
    }}
  />
);

export default function NexusStrategy() {
  const [active, setActive] = useState("ecosystem");
  const [aiSubTab, setAiSubTab] = useState("overview");
  const [oiSubTab, setOiSubTab] = useState("overview");

  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        background: "#f6f7fa",
        minHeight: "100vh",
        padding: "32px 20px",
        maxWidth: 960,
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <h1
          style={{
            margin: 0,
            fontSize: 32,
            fontWeight: 800,
            color: "#1a1d2e",
            letterSpacing: "-0.5px",
          }}
        >
          Nexus Strategy
        </h1>
        <p style={{ margin: "6px 0 20px", color: "#888", fontSize: 14 }}>
          Industrial Group — Go-Forward Plan
        </p>
        <div
          style={{
            display: "flex",
            gap: 6,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {sections.map((s) => (
            <Pill key={s} active={active === s} onClick={() => setActive(s)}>
              {sectionLabels[s]}
            </Pill>
          ))}
        </div>
      </div>

      {/* ═══ ECOSYSTEM ═══ */}
      {active === "ecosystem" && (
        <div style={{ display: "grid", gap: 18 }}>
          <Card>
            <SectionTitle>The Nexus Ecosystem</SectionTitle>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "#444", margin: 0 }}>
              Nexus Industrial Group is a holding company with three operating divisions —{" "}
              <strong style={{ color: "#0a7aff" }}>Industrial Services</strong>,{" "}
              <strong style={{ color: "#ff9800" }}>Industrial Products</strong>, and{" "}
              <strong style={{ color: "#00c853" }}>AI Transformation</strong>{" "}
              — plus emerging software products and the{" "}
              <strong style={{ color: "#7c4dff" }}>Oilfield Index</strong> marketplace. AI
              Transformation serves as the top-of-funnel lead generation engine, surfacing
              customer problems that map directly to existing Nexus services, products, and
              platforms.
            </p>
          </Card>
          <Card accent="#0a7aff">
            <Label>Strategic Insight</Label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginTop: 14,
              }}
            >
              <div>
                <div
                  style={{ fontWeight: 700, fontSize: 13, color: "#1a1d2e", marginBottom: 4 }}
                >
                  Old Model
                </div>
                <div style={{ fontSize: 12, color: "#666", lineHeight: 1.6 }}>
                  Cold outreach → pitch services → hope for fit. Selling off-the-shelf solutions
                  that never completely solve the problem.
                </div>
              </div>
              <div>
                <div
                  style={{ fontWeight: 700, fontSize: 13, color: "#1a1d2e", marginBottom: 4 }}
                >
                  AI Model
                </div>
                <div style={{ fontSize: 12, color: "#666", lineHeight: 1.6 }}>
                  Engage on AI opportunities → discover real operational problems → prescribe
                  customized, cost-effective solutions.
                </div>
              </div>
            </div>
          </Card>
          <Card>
            <Label color="#555">Target Customers</Label>
            <div
              style={{
                display: "flex",
                gap: 10,
                marginTop: 12,
                flexWrap: "wrap",
              }}
            >
              {["Equipment Manufacturers", "Service Companies", "Distributors & Rental"].map(
                (c) => (
                  <div
                    key={c}
                    style={{
                      background: "#f0f1f4",
                      borderRadius: 8,
                      padding: "8px 16px",
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#444",
                    }}
                  >
                    {c}
                  </div>
                )
              )}
            </div>
          </Card>
        </div>
      )}

      {/* ═══ INDUSTRIAL SERVICES ═══ */}
      {active === "industrialServices" && (
        <div style={{ display: "grid", gap: 18 }}>
          <Card>
            <SectionTitle>Industrial Services</SectionTitle>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "#444", margin: 0 }}>
              Engineered operations that reallocate client business resources to value-add
              projects — reducing operational costs and increasing market value through
              strategic resource deployment and digital execution.
            </p>
          </Card>

          <Card accent="#0a7aff">
            <Label>The Nexus Blueprint</Label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 12,
                marginTop: 14,
              }}
            >
              {[
                {
                  n: "01",
                  title: "Discover",
                  focus: "Strategic Assessment",
                  items: ["Challenges", "Goals", "Vision"],
                },
                {
                  n: "02",
                  title: "Define",
                  focus: "Success Criteria",
                  items: ["Outcomes", "KPIs & Benchmarks", "Risk Tolerance"],
                },
                {
                  n: "03",
                  title: "Develop",
                  focus: "Digital Design",
                  items: ["Workflow", "Systems", "Roles & Roadmap"],
                },
                {
                  n: "04",
                  title: "Deliver",
                  focus: "ROI",
                  items: ["Results", "Performance Tracking", "Optimization"],
                },
              ].map((p) => (
                <div
                  key={p.n}
                  style={{
                    background: "#f8f9fb",
                    borderRadius: 10,
                    padding: 14,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#0a7aff" }}>
                    {p.n}
                  </div>
                  <div
                    style={{ fontWeight: 700, fontSize: 14, color: "#1a1d2e", marginTop: 4 }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{ fontSize: 11, color: "#888", marginTop: 2, fontWeight: 600 }}
                  >
                    {p.focus}
                  </div>
                  {p.items.map((it) => (
                    <div
                      key={it}
                      style={{ fontSize: 11, color: "#666", marginTop: 3 }}
                    >
                      {it}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: 12,
                fontWeight: 700,
                color: "#0a7aff",
                marginTop: 12,
              }}
            >
              Results in 120 days or less
            </div>
          </Card>

          <Card>
            <Label>Service Tiers</Label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 14,
                marginTop: 14,
              }}
            >
              {[
                {
                  name: "BackOps as a Service",
                  price: "$1,500/mo",
                  commit: "90 days",
                  items: [
                    "Single role coverage",
                    "6 tasks, client-chosen",
                    "Essential functions only",
                    "10-day deployment",
                    "Same time zone as U.S.",
                  ],
                },
                {
                  name: "Marketing as a Subscription",
                  price: "$1,000/mo",
                  commit: "90 days",
                  items: [
                    "Branding revamp",
                    "2 Socials (2x weekly posts)",
                    "Google profile management",
                    "3 Sales materials",
                    "1 Bonus service, client-chosen",
                  ],
                },
                {
                  name: "Enterprise Optimization",
                  price: "Custom",
                  commit: "Full partnership",
                  items: [
                    "Full back-office solution",
                    "Dedicated team",
                    "Custom integration",
                    "Strategic consulting",
                    "Scalable resources",
                  ],
                },
              ].map((t) => (
                <div
                  key={t.name}
                  style={{
                    background: "#f8f9fb",
                    borderRadius: 10,
                    padding: 16,
                  }}
                >
                  <div
                    style={{ fontWeight: 700, fontSize: 14, color: "#1a1d2e", marginBottom: 10 }}
                  >
                    {t.name}
                  </div>
                  {t.items.map((it) => (
                    <div
                      key={it}
                      style={{ fontSize: 12, color: "#666", marginBottom: 4 }}
                    >
                      • {it}
                    </div>
                  ))}
                  <Divider />
                  <div style={{ fontWeight: 800, fontSize: 18, color: "#0a7aff" }}>
                    {t.price}
                  </div>
                  <div style={{ fontSize: 11, color: "#888" }}>{t.commit}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <Label>Cost Comparison — Houston vs. Nexus</Label>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: 14,
                fontSize: 13,
              }}
            >
              <thead>
                <tr>
                  {["Role", "Houston Cost", "Nexus Cost", "Savings"].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "left",
                        padding: "8px 10px",
                        borderBottom: "2px solid #eee",
                        fontWeight: 700,
                        color: "#1a1d2e",
                        fontSize: 12,
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Inside Sales", "$72,800/yr", "$38,220/yr", "40-55%"],
                  ["Marketing Analyst", "$81,200/yr", "$42,630/yr", "40-55%"],
                  ["Sales Administration", "$67,200/yr", "$35,280/yr", "40-55%"],
                ].map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        style={{
                          padding: "8px 10px",
                          borderBottom: "1px solid #f0f0f0",
                          color: j === 3 ? "#00c853" : "#444",
                          fontWeight: j === 3 ? 700 : 400,
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div
              style={{
                background: "#0a7aff0a",
                borderRadius: 8,
                padding: "12px 16px",
                marginTop: 14,
                fontSize: 13,
                fontWeight: 700,
                color: "#0a7aff",
                textAlign: "center",
              }}
            >
              5-Person Team &nbsp;→&nbsp; $333,200/yr &nbsp;→&nbsp; $189,630/yr &nbsp;→&nbsp;
              $171,570/yr saved
            </div>
            <p style={{ fontSize: 11, color: "#888", marginTop: 10, lineHeight: 1.6 }}>
              Plus hidden in-house costs: recruitment ($3-5K/hire), onboarding (2-3 months
              productivity loss), office space ($250-350/mo/employee), equipment
              ($2-3K/employee), turnover (50-200% of annual salary), management overhead
              (15-20% of supervisor time), and benefits burden (~20%).
            </p>
          </Card>
        </div>
      )}

      {/* ═══ INDUSTRIAL PRODUCTS ═══ */}
      {active === "industrialProducts" && (
        <div style={{ display: "grid", gap: 18 }}>
          <Card>
            <SectionTitle>Industrial Products — Sourcing</SectionTitle>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "#444", margin: 0 }}>
              Strategic sourcing solutions that reduce cost, mitigate tariff exposure, and
              build resilient supply chains for oilfield equipment manufacturers and service
              companies.
            </p>
          </Card>

          <Card>
            <Label>Sourcing Services</Label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                marginTop: 14,
              }}
            >
              {[
                {
                  title: "Tariff Mitigation",
                  accent: "#ff4d4d",
                  desc: "Restructure supply chains to minimize tariff exposure. Leverage Mexico's 13 free trade agreements and USMCA compliance to avoid duties on goods entering the U.S.",
                  items: [
                    "Country-of-origin analysis",
                    "Tariff classification review",
                    "USMCA qualification support",
                    "Duty drawback identification",
                  ],
                },
                {
                  title: "Nearshoring",
                  accent: "#0a7aff",
                  desc: "Move manufacturing and assembly operations from Asia to the Texas-Tlaxcala corridor. Same time zone, 1-day truck delivery, 14-hour advantage vs. Asia.",
                  items: [
                    "Facility identification & vetting",
                    "Vendor qualification & onboarding",
                    "Quality management systems",
                    "Transition planning & execution",
                  ],
                },
                {
                  title: "BCC Boutique Sourcing",
                  accent: "#ff9800",
                  desc: "White-glove sourcing for specialized oilfield components and materials. We find what you need when standard channels can't deliver.",
                  items: [
                    "Hard-to-find component sourcing",
                    "Custom fabrication coordination",
                    "Material certification & traceability",
                    "Expedited procurement for urgent needs",
                  ],
                },
                {
                  title: "Supply Chain Optimization",
                  accent: "#00c853",
                  desc: "End-to-end analysis and restructuring of procurement, logistics, and inventory to reduce total landed cost and improve reliability.",
                  items: [
                    "Total landed cost analysis",
                    "Vendor consolidation strategy",
                    "Inventory optimization modeling",
                    "Logistics & freight negotiation",
                  ],
                },
              ].map((s) => (
                <div
                  key={s.title}
                  style={{
                    background: "#f8f9fb",
                    borderRadius: 10,
                    padding: 16,
                    borderLeft: `3px solid ${s.accent}`,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: s.accent,
                      marginBottom: 6,
                    }}
                  >
                    {s.title}
                  </div>
                  <div
                    style={{ fontSize: 12, color: "#666", lineHeight: 1.6, marginBottom: 10 }}
                  >
                    {s.desc}
                  </div>
                  {s.items.map((it) => (
                    <div
                      key={it}
                      style={{ fontSize: 11, color: "#555", marginBottom: 3 }}
                    >
                      ● {it}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Card>

          <Card accent="#ff9800">
            <Label color="#ff9800">The Advantage — Why Mexico</Label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 12,
                marginTop: 14,
              }}
            >
              {[
                {
                  title: "Economics",
                  items: ["Labor savings: +70%", "Freight reduction: +75%", "Energy savings: +20%"],
                  color: "#00c853",
                },
                {
                  title: "Geography",
                  items: [
                    "Same time zone as U.S. operations",
                    "1-day truck delivery to Texas",
                    "USMCA free trade zone",
                    "14-hour advantage vs. Asia",
                  ],
                },
                {
                  title: "Proven Model",
                  items: [
                    "$15-20M in direct savings delivered",
                    "8-figure revenue growth for clients",
                    "Trusted by F500 companies",
                  ],
                },
                {
                  title: "Tariff Protection",
                  items: [
                    "Less reliance on Asia supply chain",
                    "13 free trade agreements via Mexico",
                    "USMCA-compliant structures",
                    "Skilled workforce ready to scale",
                  ],
                },
              ].map((b) => (
                <div key={b.title} style={{ fontSize: 12 }}>
                  <div
                    style={{ fontWeight: 700, color: "#1a1d2e", marginBottom: 6 }}
                  >
                    {b.title}
                  </div>
                  {b.items.map((it) => (
                    <div
                      key={it}
                      style={{ color: "#666", marginBottom: 3, lineHeight: 1.5 }}
                    >
                      • {it}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <Label color="#00c853">How AI Consulting Feeds Sourcing</Label>
            <p
              style={{
                fontSize: 13,
                color: "#666",
                lineHeight: 1.6,
                margin: "10px 0 14px",
              }}
            >
              AI Transformation engagements naturally uncover sourcing opportunities when
              analyzing supply chain, procurement, and operations:
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr",
                gap: "6px 12px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 11,
                  color: "#888",
                  textTransform: "uppercase",
                }}
              >
                AI Discovery Finding
              </div>
              <div />
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 11,
                  color: "#888",
                  textTransform: "uppercase",
                }}
              >
                Sourcing Solution
              </div>
              {[
                ["High tariff exposure on Asian imports", "Tariff Mitigation"],
                ["Long lead times from overseas vendors", "Nearshoring"],
                ["Difficulty sourcing specialty components", "BCC Boutique Sourcing"],
                ["Excessive total landed costs", "Supply Chain Optimization"],
                ["Single-source risk on critical parts", "Vendor diversification"],
              ].map(([f, s], i) => (
                <React.Fragment key={i}>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#444",
                      padding: "6px 0",
                      borderTop: "1px solid #f0f0f0",
                    }}
                  >
                    {f}
                  </div>
                  <div style={{ color: "#ccc", fontSize: 14 }}>→</div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#0a7aff",
                      fontWeight: 600,
                      borderTop: "1px solid #f0f0f0",
                      padding: "6px 0",
                    }}
                  >
                    {s}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* ═══ AI TRANSFORMATION ═══ */}
      {active === "aiTransformation" && (
        <div style={{ display: "grid", gap: 18 }}>
          <Card>
            <SectionTitle>AI Transformation</SectionTitle>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "#444", margin: 0 }}>
              AI Transformation is the practice of integrating AI into how your business
              functions — adopted by real people, driving real results.
            </p>
            <div
              style={{
                display: "flex",
                gap: 6,
                marginTop: 14,
                flexWrap: "wrap",
              }}
            >
              {[
                { key: "overview", label: "Overview" },
                { key: "engage", label: "Ways to Engage" },
                { key: "tiers", label: "Service Tiers" },
                { key: "usecases", label: "Use Cases" },
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => setAiSubTab(t.key)}
                  style={{
                    padding: "5px 14px",
                    borderRadius: "6px",
                    border: "none",
                    background: aiSubTab === t.key ? "#0a7aff22" : "transparent",
                    color: aiSubTab === t.key ? "#0a7aff" : "#666a7a",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </Card>

          {aiSubTab === "overview" && (
            <Card accent="#00c853">
              <Label color="#00c853">The Practice</Label>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#1a1d2e",
                  margin: "12px 0 6px",
                }}
              >
                Why This Is the Lead Gen Engine
              </div>
              <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, margin: "0 0 14px" }}>
                Every AI engagement is a deep discovery session. You're inside the customer's
                operations, understanding their pain points firsthand. The readiness evaluation
                alone surfaces dozens of opportunities that map to Nexus Industrial Services,
                Industrial Products (Sourcing), and Software Products.
              </p>
              {[
                {
                  finding: "Sales team overwhelmed with admin",
                  solution: "BackOps as a Service",
                },
                {
                  finding: "Marketing understaffed or inconsistent",
                  solution: "Marketing Subscription",
                },
                {
                  finding: "High tariff exposure on imports",
                  solution: "Industrial Products — Tariff Mitigation",
                },
                {
                  finding: "Long lead times from overseas vendors",
                  solution: "Industrial Products — Nearshoring",
                },
                {
                  finding: "No structured buyer outreach process",
                  solution: "Oilfield Index",
                },
                {
                  finding: "Multiple departments need help",
                  solution: "Enterprise Optimization",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 8,
                    alignItems: "baseline",
                    marginBottom: 6,
                  }}
                >
                  <span style={{ color: "#00c853", fontWeight: 700 }}>●</span>
                  <span style={{ fontSize: 12, color: "#444" }}>{item.finding}</span>
                  <span style={{ fontSize: 12, color: "#0a7aff", fontWeight: 600 }}>
                    → {item.solution}
                  </span>
                </div>
              ))}
            </Card>
          )}

          {aiSubTab === "engage" && (
            <Card accent="#0a7aff">
              <Label>Ways to Engage</Label>
              <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, margin: "10px 0" }}>
                From quick assessments to full transformation, we meet you where you are.
              </p>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#1a1d2e",
                  marginBottom: 10,
                }}
              >
                Engagement → Service Tier Mapping
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto 1fr",
                  gap: "4px 12px",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 11,
                    color: "#888",
                    textTransform: "uppercase",
                    paddingBottom: 6,
                  }}
                >
                  Engagement
                </div>
                <div />
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 11,
                    color: "#888",
                    textTransform: "uppercase",
                    paddingBottom: 6,
                  }}
                >
                  Maps To
                </div>
                {[
                  ["AI Readiness Audit", "Tier 1 — AI Foundations"],
                  ["Corporate Education", "Tier 1 — AI Foundations"],
                  ["Use Case Discovery", "Tier 1 → Tier 2 bridge"],
                  ["Point Solutions", "Tier 2 — Advanced AI"],
                  ["AI Engineering", "Tier 3 — Bespoke Software"],
                  ["AI Diligence", "Standalone advisory"],
                  ["Full Transformation", "All tiers + Industrial"],
                ].map(([eng, tier], i) => (
                  <React.Fragment key={i}>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#444",
                        fontWeight: 600,
                        padding: "6px 0",
                        borderTop: "1px solid #f0f0f0",
                      }}
                    >
                      {eng}
                    </div>
                    <div style={{ color: "#ccc" }}>→</div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#0a7aff",
                        fontWeight: 600,
                        padding: "6px 0",
                        borderTop: "1px solid #f0f0f0",
                      }}
                    >
                      {tier}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </Card>
          )}

          {aiSubTab === "tiers" && (
            <Card>
              <Label>Three-Tier AI Services Model</Label>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: 14,
                  marginTop: 14,
                }}
              >
                {[
                  {
                    tier: "Tier 1",
                    title: "AI Foundations",
                    subtitle: "Readiness, Training & Tool Adoption",
                    accent: "#0a7aff",
                    items: [
                      "Culture & business readiness evaluation",
                      "AI Readiness Scorecard deliverable",
                      "AI basics training (role-specific)",
                      "Existing tool deployment (ChatGPT, Copilot, Claude)",
                      "Prompt libraries & internal playbooks",
                      "Usage policies & governance",
                    ],
                    role: "Entry point & lead generation",
                  },
                  {
                    tier: "Tier 2",
                    title: "Advanced AI",
                    subtitle: "Efficiency & Information Visibility",
                    accent: "#ff9800",
                    items: [
                      "AI-driven workflow automation",
                      "Intelligent document processing",
                      "Automated reporting & KPI dashboards",
                      "Unlocking trapped data across systems",
                      "AI-powered search & retrieval",
                      "Custom AI integrations (ERP, CRM)",
                    ],
                    role: "Value creation & operational ROI",
                  },
                  {
                    tier: "Tier 3",
                    title: "Bespoke Software",
                    subtitle: "Custom AI + Traditional Development",
                    accent: "#00c853",
                    items: [
                      "AI-powered custom applications",
                      "Traditional custom development",
                      "Hybrid solutions (AI + conventional)",
                      "SaaS product creation",
                      "Oilfield domain expertise baked in",
                      "Licensing & recurring revenue models",
                    ],
                    role: "Product creation & recurring revenue",
                  },
                ].map((t) => (
                  <div
                    key={t.tier}
                    style={{
                      background: "#f8f9fb",
                      borderRadius: 10,
                      padding: 16,
                      borderTop: `3px solid ${t.accent}`,
                    }}
                  >
                    <Label color={t.accent}>{t.tier}</Label>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 15,
                        color: "#1a1d2e",
                        marginTop: 8,
                      }}
                    >
                      {t.title}
                    </div>
                    <div style={{ fontSize: 11, color: "#888", marginBottom: 10 }}>
                      {t.subtitle}
                    </div>
                    {t.items.map((it) => (
                      <div
                        key={it}
                        style={{ fontSize: 12, color: "#666", marginBottom: 4 }}
                      >
                        • {it}
                      </div>
                    ))}
                    <Divider />
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: t.accent,
                        textAlign: "center",
                      }}
                    >
                      {t.role}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 14,
                  fontSize: 12,
                  color: "#888",
                }}
              >
                <span style={{ fontWeight: 700, color: "#0a7aff" }}>Lower barrier</span>
                <span>→→→→→</span>
                <span style={{ fontWeight: 700, color: "#00c853" }}>Higher value</span>
              </div>
            </Card>
          )}

          {aiSubTab === "usecases" && (
            <Card>
              <Label>Use Cases by Department</Label>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                  marginTop: 14,
                }}
              >
                {[
                  {
                    dept: "Sales",
                    crossSell: "Marketing Subscription, Oilfield Index, BackOps",
                    cases: [
                      "AI-assisted proposal and quote generation",
                      "Account intelligence summaries from call transcripts",
                      "Lead scoring and prioritization from CRM data",
                      "Automated follow-up sequencing and email drafting",
                      "Competitive battlecard generation from market data",
                    ],
                  },
                  {
                    dept: "Marketing",
                    crossSell: "Marketing Subscription, Oilfield Index",
                    cases: [
                      "Content creation for trade publications and social media",
                      "SEO optimization and keyword strategy for oilfield terms",
                      "Trade show and event materials automation",
                      "Customer case study drafting from project data",
                      "Brand monitoring and competitor content analysis",
                    ],
                  },
                  {
                    dept: "Operations / Manufacturing",
                    crossSell: "Enterprise Optimization",
                    cases: [
                      "Predictive maintenance scheduling from equipment sensor data",
                      "Quality inspection reporting and trend analysis",
                      "Production scheduling optimization across work centers",
                      "Non-conformance root cause analysis from historical data",
                      "Standard operating procedure generation and updates",
                    ],
                  },
                  {
                    dept: "Engineering",
                    crossSell: "Enterprise Optimization, NPD App",
                    cases: [
                      "Technical document search and retrieval across legacy files",
                      "Bill of materials analysis and optimization",
                      "API and industry specification compliance checking",
                      "Design review preparation and checklist automation",
                      "Patent landscape analysis and prior art search",
                    ],
                  },
                  {
                    dept: "Finance",
                    crossSell: "BackOps as a Service",
                    cases: [
                      "Automated invoice processing and three-way matching",
                      "Budget variance analysis and forecasting narratives",
                      "Month-end close task automation and reconciliation",
                      "Customer credit risk assessment from financial data",
                      "Capital expenditure tracking and ROI reporting",
                    ],
                  },
                  {
                    dept: "Accounting",
                    crossSell: "BackOps as a Service",
                    cases: [
                      "Accounts payable and receivable workflow automation",
                      "Expense report processing and policy compliance checks",
                      "Revenue recognition analysis for complex contracts",
                      "Audit preparation and document assembly",
                      "Tax filing support and jurisdiction research",
                    ],
                  },
                  {
                    dept: "Supply Chain",
                    crossSell: "Nexus Sourcing, Industrial Products",
                    cases: [
                      "Vendor evaluation and scoring from performance history",
                      "Demand forecasting from sales pipeline and seasonal trends",
                      "Purchase order automation and approval routing",
                      "Logistics optimization and freight cost analysis",
                      "Tariff impact modeling and alternate sourcing recommendations",
                    ],
                  },
                  {
                    dept: "Human Resources",
                    crossSell: "BackOps as a Service, Enterprise Optimization",
                    cases: [
                      "Job description generation tailored to oilfield roles",
                      "Resume screening and candidate shortlisting",
                      "Onboarding document and training material creation",
                      "Employee handbook policy Q&A assistant",
                      "Performance review drafting from manager inputs",
                    ],
                  },
                  {
                    dept: "Legal / IP",
                    crossSell: "Enterprise Optimization",
                    cases: [
                      "Contract review and redline comparison",
                      "Regulatory compliance monitoring across jurisdictions",
                      "Patent portfolio management and renewal tracking",
                      "NDA and MSA template generation and customization",
                      "Litigation risk assessment from case history data",
                    ],
                  },
                  {
                    dept: "Product Development",
                    crossSell: "Enterprise Optimization, NPD App",
                    cases: [
                      "Market research synthesis from earnings calls and filings",
                      "Business case drafting from structured inputs",
                      "Voice of customer analysis from field reports and surveys",
                      "Stage-gate documentation and review preparation",
                      "Competitive product benchmarking and feature comparison",
                    ],
                  },
                ].map((d) => (
                  <div
                    key={d.dept}
                    style={{
                      background: "#f8f9fb",
                      borderRadius: 10,
                      padding: 14,
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 14,
                        color: "#1a1d2e",
                        marginBottom: 8,
                      }}
                    >
                      {d.dept}
                    </div>
                    {d.cases.map((c, i) => (
                      <div
                        key={i}
                        style={{ fontSize: 11, color: "#555", marginBottom: 3, lineHeight: 1.5 }}
                      >
                        ●{" "}{c}
                      </div>
                    ))}
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: 11,
                        color: "#0a7aff",
                        fontWeight: 600,
                      }}
                    >
                      Nexus: {d.crossSell}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

      {/* ═══ SOFTWARE PRODUCTS ═══ */}
      {active === "softwareProducts" && (
        <div style={{ display: "grid", gap: 18 }}>
          <Card>
            <SectionTitle>Software Product Opportunities</SectionTitle>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "#444", margin: 0 }}>
              These emerge naturally from consulting engagements — built once, sold many times.
            </p>
          </Card>

          <Card accent="#0a7aff">
            <Label>SaaS Product</Label>
            <div
              style={{ fontWeight: 700, fontSize: 18, color: "#1a1d2e", margin: "10px 0 4px" }}
            >
              Strategic Sales App
            </div>
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, margin: "0 0 12px" }}>
              <strong>Problem:</strong> Field salespeople capture critical account intelligence
              in their heads, in scattered notes, or not at all. Management has poor visibility
              into account activity and strategy.
            </p>
            {[
              "Voice-driven input — talk naturally about meetings and calls",
              "AI processes conversations into structured outputs",
              "Leadership dashboards without burdening field teams",
              "Purpose-built for oilfield sales workflows",
            ].map((it) => (
              <div
                key={it}
                style={{ fontSize: 12, color: "#555", marginBottom: 4 }}
              >
                • {it}
              </div>
            ))}
            <div
              style={{
                marginTop: 12,
                fontSize: 12,
                fontWeight: 700,
                color: "#0a7aff",
              }}
            >
              Revenue: Monthly subscription per seat
            </div>
          </Card>

          <Card accent="#ff9800">
            <Label color="#ff9800">SaaS Product</Label>
            <div
              style={{ fontWeight: 700, fontSize: 18, color: "#1a1d2e", margin: "10px 0 4px" }}
            >
              New Product Development App
            </div>
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, margin: "0 0 12px" }}>
              <strong>Problem:</strong> Oil & gas companies have ideas for new products but lack
              a structured, repeatable process to evaluate and develop them.
            </p>
            {[
              "AI-guided workflow from ideation through launch",
              "Structured stage-gate with built-in prompts",
              '"Easy button" for written business cases',
              "Captures learning from successes and failures",
            ].map((it) => (
              <div
                key={it}
                style={{ fontSize: 12, color: "#555", marginBottom: 4 }}
              >
                • {it}
              </div>
            ))}
            <div
              style={{
                marginTop: 12,
                fontSize: 12,
                fontWeight: 700,
                color: "#ff9800",
              }}
            >
              Revenue: Monthly subscription, tiered by company size
            </div>
          </Card>
        </div>
      )}

      {/* ═══ OILFIELD INDEX ═══ */}
      {active === "oilfieldIndex" && (
        <div style={{ display: "grid", gap: 18 }}>
          <Card>
            <SectionTitle>Oilfield Index</SectionTitle>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "#444", margin: 0 }}>
              The industry's first purpose-built B2B marketplace connecting buyers and sellers
              of oilfield equipment — combining Grainger-style product depth with intelligent
              RFQ workflows and automated vendor follow-up.
            </p>
            <div
              style={{
                display: "flex",
                gap: 6,
                marginTop: 14,
                flexWrap: "wrap",
              }}
            >
              {[
                { key: "overview", label: "Overview" },
                { key: "platform", label: "Platform" },
                { key: "pricing", label: "Pricing & Revenue" },
                { key: "complementary", label: "Complementary Services" },
                { key: "competitive", label: "Competitive Edge" },
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => setOiSubTab(t.key)}
                  style={{
                    padding: "5px 14px",
                    borderRadius: "6px",
                    border: "none",
                    background: oiSubTab === t.key ? "#7c4dff22" : "transparent",
                    color: oiSubTab === t.key ? "#7c4dff" : "#666a7a",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </Card>

          {oiSubTab === "overview" && (
            <>
              <Card accent="#7c4dff">
                <Label color="#7c4dff">The Vision</Label>
                <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7, margin: "10px 0" }}>
                  Oilfield Index is a specialized B2B marketplace with the look and feel of
                  Grainger.com — but purpose-built for the oil & gas equipment industry. Buyers
                  search a curated catalog of oilfield equipment, submit detailed RFQs with
                  technical specifications (pressure ratings, material grades, API certifications),
                  and receive qualified quotes from vetted suppliers. The platform automates
                  follow-up with vendors until a quote is submitted, solving one of the industry's
                  biggest pain points: the black hole of unanswered RFQs.
                </p>
              </Card>

              <Card>
                <Label color="#555">The Problem We Solve</Label>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                    marginTop: 14,
                  }}
                >
                  <div
                    style={{
                      background: "#fff5f5",
                      borderRadius: 10,
                      padding: 16,
                      borderLeft: "3px solid #ff4d4d",
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#ff4d4d", marginBottom: 8 }}>
                      For Buyers
                    </div>
                    {[
                      "Can't find specialized oilfield equipment online",
                      "General directories lack technical depth (pressure ratings, API specs)",
                      "RFQs sent to vendors go unanswered for weeks",
                      "No way to compare multiple suppliers efficiently",
                      "Procurement teams waste hours on phone calls and emails",
                    ].map((it) => (
                      <div key={it} style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>
                        • {it}
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      background: "#f5fff7",
                      borderRadius: 10,
                      padding: 16,
                      borderLeft: "3px solid #00c853",
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#00c853", marginBottom: 8 }}>
                      For Suppliers
                    </div>
                    {[
                      "Rely on cold calls, trade shows, and word-of-mouth",
                      "Existing platforms (ThomasNet, IndustryNet) are generic",
                      "No qualified lead flow for niche oilfield products",
                      "Small/mid-size vendors invisible to procurement teams",
                      "No structured way to showcase technical capabilities",
                    ].map((it) => (
                      <div key={it} style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>
                        • {it}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card>
                <Label color="#7c4dff">Target Users</Label>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    marginTop: 12,
                    flexWrap: "wrap",
                  }}
                >
                  {[
                    "Procurement Managers",
                    "Operations Leads",
                    "Field Engineers",
                    "Supply Chain Managers",
                    "Small/Mid-Size Suppliers",
                    "OEM Sales Teams",
                  ].map((c) => (
                    <div
                      key={c}
                      style={{
                        background: "#7c4dff12",
                        borderRadius: 8,
                        padding: "8px 14px",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#7c4dff",
                      }}
                    >
                      {c}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 14, fontSize: 12, color: "#888" }}>
                  <strong>Primary Geography:</strong> North America — TX, OK, LA, AB focus, expanding globally
                </div>
              </Card>
            </>
          )}

          {oiSubTab === "platform" && (
            <>
              <Card accent="#7c4dff">
                <Label color="#7c4dff">Platform Architecture</Label>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 14,
                    marginTop: 14,
                  }}
                >
                  {[
                    {
                      title: "Grainger-Style Catalog",
                      accent: "#7c4dff",
                      items: [
                        "Hierarchical product categories (Drilling → Bits → PDC Bits)",
                        "Detailed technical specifications per product",
                        "Filterable by pressure rating, material, API spec, size",
                        "SEO-friendly URLs (/oilfield-equipment/hydraulic-fracturing/pumps)",
                        "PDF catalog and OEM datasheet integration",
                      ],
                    },
                    {
                      title: "Intelligent RFQ System",
                      accent: "#0a7aff",
                      items: [
                        "Specification-rich RFQ forms (PSI, material grade, certifications)",
                        "Auto-matching buyers to qualified vendors",
                        "Automated follow-up until quote is submitted",
                        "Multi-vendor quote comparison tools",
                        "RFQ qualification scoring for vendors",
                      ],
                    },
                    {
                      title: "Vendor Profiles",
                      accent: "#ff9800",
                      items: [
                        "Company details, locations, capabilities",
                        "Product line catalogs with technical specs",
                        "API certifications and compliance badges",
                        "Multi-location support with geographic coordinates",
                        "Performance metrics and response time tracking",
                      ],
                    },
                  ].map((s) => (
                    <div
                      key={s.title}
                      style={{
                        background: "#f8f9fb",
                        borderRadius: 10,
                        padding: 16,
                        borderTop: `3px solid ${s.accent}`,
                      }}
                    >
                      <div
                        style={{ fontWeight: 700, fontSize: 14, color: "#1a1d2e", marginBottom: 8 }}
                      >
                        {s.title}
                      </div>
                      {s.items.map((it) => (
                        <div key={it} style={{ fontSize: 11, color: "#555", marginBottom: 4, lineHeight: 1.5 }}>
                          • {it}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <Label color="#555">Equipment Category Hierarchy</Label>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 12,
                    marginTop: 14,
                  }}
                >
                  {[
                    {
                      category: "Drilling Equipment",
                      items: ["Drill Bits (PDC, Roller Cone)", "Drilling Fluids & Additives", "BHA Components", "Top Drives & Rotary Tables"],
                    },
                    {
                      category: "Completion Equipment",
                      items: ["Casing & Tubing", "Packers & Plugs", "Perforating Systems", "Completion Tools"],
                    },
                    {
                      category: "Hydraulic Fracturing",
                      items: ["Triplex & Quintuplex Pumps", "Valves & Fittings (1502)", "Pressure Control Equipment", "Chemical Injection Systems"],
                    },
                    {
                      category: "Production Equipment",
                      items: ["Artificial Lift (ESP, Rod Pumps)", "Wellheads & Christmas Trees", "Separators & Treaters", "Surface Equipment"],
                    },
                  ].map((c) => (
                    <div key={c.category} style={{ background: "#f8f9fb", borderRadius: 10, padding: 14 }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "#7c4dff", marginBottom: 8 }}>
                        {c.category}
                      </div>
                      {c.items.map((it) => (
                        <div key={it} style={{ fontSize: 11, color: "#666", marginBottom: 3 }}>
                          • {it}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 12, fontSize: 11, color: "#888", lineHeight: 1.6 }}>
                  <strong>Critical Specifications Tracked:</strong> Pressure ratings (PSI), material grades (316SS, Inconel, Hastelloy),
                  end connections (NPT, flanged, WECO 1502), temperature ratings, API certifications (6A, 16A, 7-1), NACE compliance
                </div>
              </Card>


            </>
          )}

          {oiSubTab === "pricing" && (
            <>
              <Card accent="#7c4dff">
                <Label color="#7c4dff">Category-Based Tier Pricing</Label>
                <p style={{ fontSize: 12, color: "#666", lineHeight: 1.6, margin: "10px 0 14px" }}>
                  Pricing scales with business complexity — companies with more product lines
                  pay more, aligning cost with value received.
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4,1fr)",
                    gap: 14,
                  }}
                >
                  {[
                    {
                      name: "Starter",
                      price: "$2,400/yr",
                      color: "#888",
                      items: [
                        "1-2 product categories",
                        "Basic company profile",
                        "Up to 25 listings",
                        "Standard RFQ reception",
                        "Basic analytics",
                      ],
                    },
                    {
                      name: "Professional",
                      price: "$6,000/yr",
                      color: "#0a7aff",
                      items: [
                        "3-8 product categories",
                        "Enhanced profile with video/cases",
                        "Up to 100 listings",
                        "Automated RFQ follow-up",
                        "Lead scoring & qualification",
                        "Advanced analytics",
                      ],
                    },
                    {
                      name: "Enterprise",
                      price: "$12,000/yr",
                      color: "#ff9800",
                      items: [
                        "Unlimited categories",
                        "Premium profile with branding",
                        "Unlimited listings",
                        "Full automation suite",
                        "Custom lead qualification",
                        "API access for ERP integration",
                        "Dedicated account manager",
                      ],
                    },
                    {
                      name: "Market Leader",
                      price: "$24,000+/yr",
                      color: "#7c4dff",
                      items: [
                        "Everything in Enterprise",
                        "Featured search placement",
                        "Sponsored content",
                        "Market intelligence reports",
                        "Custom integrations",
                        "Co-marketing opportunities",
                      ],
                    },
                  ].map((t) => (
                    <div
                      key={t.name}
                      style={{
                        background: "#f8f9fb",
                        borderRadius: 10,
                        padding: 16,
                        borderTop: `3px solid ${t.color}`,
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1d2e" }}>
                        {t.name}
                      </div>
                      <div style={{ fontWeight: 800, fontSize: 20, color: t.color, margin: "6px 0 10px" }}>
                        {t.price}
                      </div>
                      {t.items.map((it) => (
                        <div key={it} style={{ fontSize: 11, color: "#666", marginBottom: 3 }}>
                          • {it}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <Label color="#00c853">Revenue Streams</Label>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3,1fr)",
                    gap: 14,
                    marginTop: 14,
                  }}
                >
                  {[
                    {
                      stream: "Subscription Revenue",
                      desc: "Tiered annual plans from $2,400 to $24,000+ per vendor, scaling with product line complexity",
                      icon: "📊",
                    },
                    {
                      stream: "Performance Add-Ons",
                      desc: "Pay-per-qualified-RFQ ($25-50/each) and category sponsorship ($500-2,000/mo per category)",
                      icon: "⚡",
                    },
                    {
                      stream: "Transaction & Marketplace",
                      desc: "Listing fees, premium placement, concierge sourcing services for complex/urgent needs",
                      icon: "🔄",
                    },
                  ].map((r) => (
                    <div
                      key={r.stream}
                      style={{ background: "#f8f9fb", borderRadius: 10, padding: 16, textAlign: "center" }}
                    >
                      <div style={{ fontSize: 28, marginBottom: 8 }}>{r.icon}</div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1d2e", marginBottom: 6 }}>
                        {r.stream}
                      </div>
                      <div style={{ fontSize: 12, color: "#666", lineHeight: 1.6 }}>{r.desc}</div>
                    </div>
                  ))}
                </div>
              </Card>


            </>
          )}

          {oiSubTab === "complementary" && (
            <>
              <Card accent="#ff9800">
                <Label color="#ff9800">Complementary Services & Products</Label>
                <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7, margin: "10px 0" }}>
                  Oilfield Index engagements naturally reveal deeper supply chain challenges
                  that map directly to Nexus Industrial Products and consulting services.
                  When buyers search for equipment or suppliers submit RFQs, the platform
                  surfaces opportunities to deliver higher-value solutions.
                </p>
              </Card>

              <Card>
                <Label color="#7c4dff">Platform Activity → Service Opportunity</Label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "6px 12px", alignItems: "center", marginTop: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: 11, color: "#888", textTransform: "uppercase" }}>
                    Oilfield Index Signal
                  </div>
                  <div />
                  <div style={{ fontWeight: 700, fontSize: 11, color: "#888", textTransform: "uppercase" }}>
                    Nexus Service / Product
                  </div>
                  {[
                    ["Buyer can't find domestic supplier for specialty component", "BCC Boutique Sourcing"],
                    ["High RFQ volume from Asia-dependent buyers", "Tariff Mitigation & Nearshoring"],
                    ["Vendor struggling to win quotes against imports", "Supply Chain Strategy Development"],
                    ["Buyer requesting non-standard specs or materials", "Custom Fabrication Coordination"],
                    ["Repeat RFQs for same component across multiple buyers", "Strategic Sourcing Program"],
                    ["Vendor with quality concerns flagged in RFQ responses", "Quality Sourcing Plans & QMS Support"],
                    ["Buyer sourcing critical-path items with long lead times", "Inventory & Safety Stock Strategy"],
                  ].map(([f, s], i) => (
                    <React.Fragment key={i}>
                      <div style={{ fontSize: 12, color: "#444", padding: "8px 0", borderTop: "1px solid #f0f0f0" }}>
                        {f}
                      </div>
                      <div style={{ color: "#ccc", fontSize: 14 }}>→</div>
                      <div style={{ fontSize: 12, color: "#ff9800", fontWeight: 600, borderTop: "1px solid #f0f0f0", padding: "8px 0" }}>
                        {s}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </Card>

              <Card>
                <Label color="#ff9800">Industrial Products — Specialty Sourcing</Label>
                <p style={{ fontSize: 12, color: "#666", lineHeight: 1.6, margin: "10px 0 14px" }}>
                  The marketplace generates demand signals that feed directly into Nexus
                  Industrial Products. These are high-margin, relationship-driven engagements
                  that begin with a platform interaction and expand into ongoing partnerships.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  {[
                    {
                      title: "Specialty Component Sourcing",
                      accent: "#ff9800",
                      desc: "When the marketplace can't match a buyer with an existing vendor, Nexus steps in with white-glove sourcing — locating hard-to-find oilfield components, managing custom fabrication, and ensuring material certification and traceability.",
                      items: ["Hard-to-find component identification", "Custom fabrication management", "Material certification & traceability", "Expedited procurement for critical-path items"],
                    },
                    {
                      title: "Strategic Sourcing Programs",
                      accent: "#0a7aff",
                      desc: "For buyers with recurring high-volume needs identified through platform activity, Nexus develops structured sourcing strategies that consolidate vendors, negotiate volume pricing, and build resilient multi-source supply chains.",
                      items: ["Vendor consolidation & rationalization", "Volume pricing negotiation", "Multi-source qualification", "Long-term supply agreement structuring"],
                    },
                    {
                      title: "Quality Sourcing Plans",
                      accent: "#00c853",
                      desc: "When RFQ data reveals quality risks — inconsistent specs, unverified certifications, or vendor performance issues — Nexus develops quality sourcing plans that protect buyers and help vendors improve.",
                      items: ["Vendor quality audits & scorecards", "Incoming inspection protocols", "API & NACE compliance verification", "Corrective action & continuous improvement plans"],
                    },
                    {
                      title: "Supply Chain Strategy Development",
                      accent: "#7c4dff",
                      desc: "Platform data reveals macro supply chain patterns — tariff exposure, geographic concentration risk, lead time vulnerabilities. Nexus translates these signals into actionable restructuring strategies.",
                      items: ["Total landed cost analysis", "Tariff exposure assessment & mitigation", "Nearshoring feasibility studies", "Safety stock & inventory optimization"],
                    },
                  ].map((s) => (
                    <div
                      key={s.title}
                      style={{
                        background: "#f8f9fb",
                        borderRadius: 10,
                        padding: 16,
                        borderLeft: `3px solid ${s.accent}`,
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 14, color: s.accent, marginBottom: 6 }}>
                        {s.title}
                      </div>
                      <div style={{ fontSize: 12, color: "#666", lineHeight: 1.6, marginBottom: 10 }}>
                        {s.desc}
                      </div>
                      {s.items.map((it) => (
                        <div key={it} style={{ fontSize: 11, color: "#555", marginBottom: 3 }}>
                          ● {it}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </Card>

              <Card accent="#00c853">
                <Label color="#00c853">The Data Advantage</Label>
                <p style={{ fontSize: 13, color: "#666", lineHeight: 1.7, margin: "10px 0" }}>
                  Unlike competitors offering sourcing services in a vacuum, Nexus leverages
                  live marketplace data to inform every recommendation. RFQ patterns, vendor
                  response times, pricing trends, and buyer behavior all feed into smarter
                  sourcing strategies — creating a feedback loop that gets more valuable over time.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginTop: 10 }}>
                  {[
                    { signal: "RFQ Volume by Category", insight: "Demand forecasting for sourcing priorities" },
                    { signal: "Vendor Response Times", insight: "Supplier reliability scoring" },
                    { signal: "Price Benchmarking", insight: "Negotiation leverage for strategic sourcing" },
                    { signal: "Geographic RFQ Patterns", insight: "Regional supply gap identification" },
                  ].map((d) => (
                    <div key={d.signal} style={{ background: "#f8f9fb", borderRadius: 10, padding: 12, textAlign: "center" }}>
                      <div style={{ fontWeight: 700, fontSize: 12, color: "#00c853", marginBottom: 4 }}>
                        {d.signal}
                      </div>
                      <div style={{ fontSize: 11, color: "#666", lineHeight: 1.5 }}>{d.insight}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}

          {oiSubTab === "competitive" && (
            <>
              <Card accent="#7c4dff">
                <Label color="#7c4dff">Competitive Positioning</Label>
                <p style={{ fontSize: 12, color: "#666", lineHeight: 1.6, margin: "10px 0 14px" }}>
                  Existing platforms are either too general (ThomasNet, IndustryNet) or too
                  expensive (Enverus, GlobalSpec). Oilfield Index wins by specializing.
                </p>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr>
                      {["Feature", "ThomasNet", "IndustryNet", "Alibaba", "Oilfield Index"].map((h) => (
                        <th
                          key={h}
                          style={{
                            textAlign: "left",
                            padding: "8px 8px",
                            borderBottom: "2px solid #eee",
                            fontWeight: 700,
                            fontSize: 11,
                            color: h === "Oilfield Index" ? "#7c4dff" : "#1a1d2e",
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["O&G Specialization", "❌ General", "❌ General", "❌ General", "✅ Purpose-built"],
                      ["Technical Specs (PSI, API)", "❌ Basic fields", "❌ Basic fields", "❌ None", "✅ Deep specs"],
                      ["Automated RFQ Follow-up", "❌ No", "❌ No", "❌ No", "✅ Yes"],
                      ["Entry Pricing", "$7K+/yr", "$1-5K/yr", "$1.4K+/yr", "$2.4K/yr"],
                      ["Lead Qualification", "❌ Basic", "❌ Basic", "❌ None", "✅ Spec-based"],
                      ["Equipment Certifications", "❌ Manual", "❌ Manual", "❌ Unreliable", "✅ Verified badges"],
                    ].map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td
                            key={j}
                            style={{
                              padding: "7px 8px",
                              borderBottom: "1px solid #f0f0f0",
                              color: j === 4 ? "#7c4dff" : j === 0 ? "#1a1d2e" : "#666",
                              fontWeight: j === 0 || j === 4 ? 600 : 400,
                            }}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>

              <Card>
                <Label color="#00c853">Competitive Moats</Label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
                  {[
                    {
                      moat: "Domain Expertise",
                      desc: "Built by oilfield professionals who understand API specs, pressure ratings, material grades, and procurement workflows. Generic platforms can't replicate this.",
                    },
                    {
                      moat: "Data Depth",
                      desc: "Curated product catalog with real technical specifications scraped from OEM catalogs, PDF datasheets, and manufacturer websites — not self-reported vendor claims.",
                    },
                    {
                      moat: "Nexus Ecosystem",
                      desc: "AI Transformation consulting feeds qualified buyers and suppliers directly into the platform. No cold-start problem — built-in demand generation from services.",
                    },
                    {
                      moat: "Automated Follow-Up",
                      desc: "RFQ follow-up automation until vendors respond — solving the #1 frustration for procurement teams and ensuring suppliers don't lose leads.",
                    },
                  ].map((m) => (
                    <div key={m.moat} style={{ background: "#f8f9fb", borderRadius: 10, padding: 16 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1d2e", marginBottom: 6 }}>
                        {m.moat}
                      </div>
                      <div style={{ fontSize: 12, color: "#666", lineHeight: 1.6 }}>{m.desc}</div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <Label color="#ff9800">Key Success Metrics</Label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginTop: 14 }}>
                  {[
                    { metric: "RFQ Response Rate", target: ">80%", desc: "vs. industry avg ~30%" },
                    { metric: "Vendor Onboarding", target: "100+ Year 1", desc: "across 5+ categories" },
                    { metric: "MRR Target", target: "$10K+", desc: "within 12 months" },
                    { metric: "Buyer Retention", target: ">70%", desc: "repeat RFQ submissions" },
                  ].map((m) => (
                    <div key={m.metric} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 24, fontWeight: 800, color: "#7c4dff" }}>{m.target}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#1a1d2e", marginTop: 4 }}>
                        {m.metric}
                      </div>
                      <div style={{ fontSize: 11, color: "#888" }}>{m.desc}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}
        </div>
      )}

      {/* ═══ ORG & FLYWHEEL ═══ */}
      {active === "orgFlywheel" && (
        <div style={{ display: "grid", gap: 18 }}>
          <Card>
            <SectionTitle>Nexus Industrial Group — Organization</SectionTitle>
            {/* Org Tree */}
            <div style={{ textAlign: "center", marginTop: 10 }}>
              <OrgNode label="Nexus Industrial Group" color="#1a1d2e" sub="Holding Company" />
              <VLine color="#1a1d2e" />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 10,
                }}
              >
                {[
                  {
                    label: "Industrial Services",
                    color: "#0a7aff",
                    sub: "Back-Office & Ops",
                  },
                  {
                    label: "Industrial Products",
                    color: "#ff9800",
                    sub: "Sourcing",
                  },
                  {
                    label: "AI Transformation",
                    color: "#00c853",
                    sub: "Consulting & Engineering",
                  },
                ].map((div) => (
                  <div key={div.label}>
                    <VLine color={div.color} />
                    <OrgNode {...div} />
                  </div>
                ))}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 10,
                  marginTop: 4,
                }}
              >
                <div>
                  {["BackOps as a Service", "Marketing Subscription", "Enterprise Optimization"].map(
                    (s) => (
                      <React.Fragment key={s}>
                        <VLine color="#0a7aff" height={10} />
                        <OrgNode label={s} color="#0a7aff" small />
                      </React.Fragment>
                    )
                  )}
                </div>
                <div>
                  {[
                    "Tariff Mitigation",
                    "Nearshoring",
                    "BCC Boutique Sourcing",
                    "Supply Chain Optimization",
                  ].map((s) => (
                    <React.Fragment key={s}>
                      <VLine color="#ff9800" height={10} />
                      <OrgNode label={s} color="#ff9800" small />
                    </React.Fragment>
                  ))}
                </div>
                <div>
                  {["Tier 1 — AI Foundations", "Tier 2 — Advanced AI", "Tier 3 — Bespoke Software"].map(
                    (s) => (
                      <React.Fragment key={s}>
                        <VLine color="#00c853" height={10} />
                        <OrgNode label={s} color="#00c853" small />
                      </React.Fragment>
                    )
                  )}
                </div>
              </div>
              <VLine color="#1a1d2e" height={14} />
              <OrgNode label="Software Products & Platforms" color="#7c4dff" sub="SaaS + Marketplace" />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 10,
                  marginTop: 4,
                }}
              >
                {["Strategic Sales App", "NPD App", "Oilfield Index"].map((p) => (
                  <React.Fragment key={p}>
                    <div>
                      <VLine color="#7c4dff" height={10} />
                      <OrgNode label={p} color="#7c4dff" small />
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </Card>

          {/* Flywheel */}
          <Card accent="#00c853">
            <Label color="#00c853">Lead Generation Flywheel</Label>
            <p style={{ fontSize: 13, color: "#666", lineHeight: 1.6, margin: "10px 0" }}>
              AI Transformation sits at the top of the funnel. Every engagement surfaces pain
              points that feed the other two divisions, software products, and the Oilfield Index
              marketplace.
            </p>
            <div
              style={{
                background: "#f8f9fb",
                borderRadius: 12,
                padding: 20,
                textAlign: "center",
                fontSize: 13,
                lineHeight: 2,
              }}
            >
              <div
                style={{ fontWeight: 700, fontSize: 11, color: "#888", textTransform: "uppercase" }}
              >
                Top of Funnel — Division 3
              </div>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#00c853" }}>
                AI Transformation
              </div>
              <div style={{ fontSize: 11, color: "#666" }}>
                Readiness · Education · Discovery · Point Solutions · Engineering · Diligence
              </div>
              <div style={{ fontSize: 18, color: "#ccc" }}>▼</div>
              <div style={{ fontSize: 12, color: "#888", fontStyle: "italic" }}>
                Surfaces pain points across operations, supply chain, sales, finance,
                engineering...
              </div>
              <div style={{ fontSize: 18, color: "#ccc" }}>▼</div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 12,
                  textAlign: "center",
                  margin: "8px 0",
                }}
              >
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 11,
                      color: "#888",
                      textTransform: "uppercase",
                    }}
                  >
                    Division 1
                  </div>
                  <div style={{ fontWeight: 700, color: "#0a7aff", fontSize: 14 }}>
                    Industrial Services
                  </div>
                  <div style={{ fontSize: 11, color: "#666" }}>
                    BackOps · Marketing · Enterprise Optimization
                  </div>
                  <div style={{ fontSize: 11, color: "#0a7aff", fontWeight: 600 }}>
                    $1K–Custom/mo
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 11,
                      color: "#888",
                      textTransform: "uppercase",
                    }}
                  >
                    Division 2
                  </div>
                  <div style={{ fontWeight: 700, color: "#ff9800", fontSize: 14 }}>
                    Industrial Products
                  </div>
                  <div style={{ fontSize: 11, color: "#666" }}>
                    Tariff Mitigation · Nearshoring · BCC Sourcing · SC Optimization
                  </div>
                  <div style={{ fontSize: 11, color: "#ff9800", fontWeight: 600 }}>
                    Project-based
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 11,
                      color: "#888",
                      textTransform: "uppercase",
                    }}
                  >
                    Platform
                  </div>
                  <div style={{ fontWeight: 700, color: "#7c4dff", fontSize: 14 }}>
                    Oilfield Index
                  </div>
                  <div style={{ fontSize: 11, color: "#666" }}>
                    B2B Marketplace · RFQs · Vendor Profiles
                  </div>
                  <div style={{ fontSize: 11, color: "#7c4dff", fontWeight: 600 }}>
                    SaaS / Marketplace
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 18, color: "#ccc" }}>▼</div>
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 11,
                    color: "#888",
                    textTransform: "uppercase",
                  }}
                >
                  Products
                </div>
                <div style={{ fontWeight: 700, color: "#7c4dff", fontSize: 14 }}>
                  Software Products
                </div>
                <div style={{ fontSize: 11, color: "#666" }}>
                  Strategic Sales App · NPD App
                </div>
                <div style={{ fontSize: 11, color: "#7c4dff", fontWeight: 600 }}>SaaS</div>
              </div>
              <div style={{ fontSize: 18, color: "#ccc" }}>▼</div>
              <div style={{ fontWeight: 700, color: "#1a1d2e", fontSize: 14 }}>
                Results & Trust
              </div>
              <div style={{ fontSize: 11, color: "#666" }}>
                Proven outcomes → Referrals → More AI Engagements
              </div>
              <div style={{ fontSize: 18, color: "#ccc" }}>↺</div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
