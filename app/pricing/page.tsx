import type { Metadata } from "next";
import Link from "next/link";
import PricingCard from "@/components/PricingCard";

export const metadata: Metadata = {
  title: "Pricing — PromptAssert",
  description:
    "PromptAssert pricing. Start free with 1,000 assertions/month. Upgrade to Pro or Team for CI-scale testing, Slack alerts, and team dashboards.",
  alternates: {
    canonical: "https://promptassert.com/pricing/",
  },
};

const pricing = [
  {
    tier: "Free",
    price: "Free",
    description: "For solo developers and side projects testing prompt quality.",
    features: [
      { text: "1,000 assertions / month", included: true },
      { text: "1 project", included: true },
      { text: "All assertion types", included: true },
      { text: "CLI + Python SDK", included: true },
      { text: "Snapshot testing", included: true },
      { text: "Community support (GitHub)", included: true },
      { text: "Slack / webhook alerts", included: false },
      { text: "Unlimited projects", included: false },
      { text: "Team dashboard", included: false },
      { text: "SSO / SAML", included: false },
      { text: "SLA support", included: false },
    ],
    cta: "Start free →",
    ctaLink: "/docs",
  },
  {
    tier: "Pro",
    price: "$19",
    description: "For engineers shipping AI features who need real CI-scale coverage.",
    features: [
      { text: "50,000 assertions / month", included: true },
      { text: "Unlimited projects", included: true },
      { text: "All assertion types", included: true },
      { text: "CLI + Python SDK", included: true },
      { text: "Snapshot testing", included: true },
      { text: "Priority email support", included: true },
      { text: "Slack & webhook alerts", included: true },
      { text: "Model comparison reports", included: true },
      { text: "Team dashboard", included: false },
      { text: "SSO / SAML", included: false },
      { text: "SLA support", included: false },
    ],
    cta: "Get Pro →",
    ctaLink: "mailto:hello@promptassert.dev?subject=PromptAssert%20Pro%20Upgrade",
    highlight: true,
    badge: "Most popular",
  },
  {
    tier: "Team",
    price: "$49",
    description: "For teams running LLMs in production who need full coverage and SLAs.",
    features: [
      { text: "Unlimited assertions", included: true },
      { text: "Unlimited projects", included: true },
      { text: "All assertion types", included: true },
      { text: "CLI + Python SDK", included: true },
      { text: "Snapshot testing", included: true },
      { text: "SLA support (4h response)", included: true },
      { text: "Slack & webhook alerts", included: true },
      { text: "Model comparison reports", included: true },
      { text: "Team dashboard", included: true },
      { text: "SSO / SAML", included: true },
      { text: "Audit logs", included: true },
    ],
    cta: "Get Team →",
    ctaLink: "mailto:sales@promptassert.dev?subject=PromptAssert%20Team%20Plan%20Inquiry",
  },
];

const faq = [
  {
    q: "What counts as an assertion?",
    a: "Each call to a pa.assert_* method counts as one assertion. A single test function may run multiple assertions. Assertions are counted per calendar month and reset on the 1st.",
  },
  {
    q: "Can I switch plans at any time?",
    a: "Yes. Upgrade or downgrade whenever you need. Upgrades take effect immediately. Downgrades take effect at the next billing cycle.",
  },
  {
    q: "Which LLM providers are supported?",
    a: "PromptAssert works with any provider that has a Python SDK: OpenAI, Anthropic, Google Gemini, Cohere, Mistral, and any OpenAI-compatible endpoint.",
  },
  {
    q: "Do I pay per API call to the LLM?",
    a: "No. PromptAssert charges for assertion evaluations — the checks we run on your model's output. You pay your LLM provider separately for inference.",
  },
  {
    q: "Is there a free trial for Pro?",
    a: "The Free tier is generous enough to evaluate PromptAssert on real tests. If you need a Pro trial for a team eval, email us.",
  },
  {
    q: "Do you offer discounts for open source projects?",
    a: "Yes. Open source projects with a public repo get Pro free. Email us with a link to your repo.",
  },
];

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PromptAssert",
    applicationCategory: "DeveloperApplication",
    offers: [
      {
        "@type": "Offer",
        name: "Free",
        price: "0",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Pro",
        price: "19",
        priceCurrency: "USD",
        priceValidUntil: "2026-12-31",
      },
      {
        "@type": "Offer",
        name: "Team",
        price: "49",
        priceCurrency: "USD",
        priceValidUntil: "2026-12-31",
      },
    ],
    operatingSystem: "Any",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="font-mono text-xs mb-3" style={{ color: "#22c55e" }}>
          pricing
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-mono mb-4" style={{ color: "#ededed" }}>
          Simple, honest pricing
        </h1>
        <p className="text-sm max-w-lg mx-auto" style={{ color: "#9ca3af" }}>
          Start free. No credit card required. Scale when your prompt test suite grows.
          All plans include every assertion type — we don&apos;t gate features.
        </p>
      </div>

      {/* Pricing cards */}
      <div className="grid md:grid-cols-3 gap-6 items-start mb-20">
        {pricing.map((plan) => (
          <PricingCard key={plan.tier} {...plan} />
        ))}
      </div>

      {/* Comparison table */}
      <div className="mb-20">
        <h2 className="text-xl font-bold font-mono mb-6 text-center" style={{ color: "#ededed" }}>
          Full comparison
        </h2>

        <div className="rounded-xl border overflow-hidden" style={{ borderColor: "#1f1f1f" }}>
          {/* Table header */}
          <div className="grid grid-cols-4 border-b text-sm font-mono font-semibold"
            style={{ borderColor: "#1f1f1f", background: "#111111" }}>
            <div className="p-4" style={{ color: "#6b7280" }}>Feature</div>
            <div className="p-4 text-center" style={{ color: "#9ca3af" }}>Free</div>
            <div className="p-4 text-center" style={{ color: "#22c55e" }}>Pro</div>
            <div className="p-4 text-center" style={{ color: "#9ca3af" }}>Team</div>
          </div>

          {[
            { label: "Monthly assertions", free: "1,000", pro: "50,000", team: "Unlimited" },
            { label: "Projects", free: "1", pro: "Unlimited", team: "Unlimited" },
            { label: "Assertion types", free: "All", pro: "All", team: "All" },
            { label: "Snapshot testing", free: "✓", pro: "✓", team: "✓" },
            { label: "Model comparison", free: "✓", pro: "✓", team: "✓" },
            { label: "Slack / webhook alerts", free: "—", pro: "✓", team: "✓" },
            { label: "Team dashboard", free: "—", pro: "—", team: "✓" },
            { label: "SSO / SAML", free: "—", pro: "—", team: "✓" },
            { label: "Audit logs", free: "—", pro: "—", team: "✓" },
            { label: "Support", free: "Community", pro: "Priority email", team: "SLA (4h)" },
          ].map((row, i) => (
            <div
              key={row.label}
              className="grid grid-cols-4 border-b text-sm"
              style={{ borderColor: "#1a1a1a", background: i % 2 === 0 ? "#0a0a0a" : "#0d0d0d" }}
            >
              <div className="p-4 font-mono" style={{ color: "#9ca3af" }}>{row.label}</div>
              <div className="p-4 text-center font-mono" style={{ color: row.free === "✓" ? "#22c55e" : row.free === "—" ? "#2a2a2a" : "#d1d5db" }}>{row.free}</div>
              <div className="p-4 text-center font-mono" style={{ color: row.pro === "✓" ? "#22c55e" : row.pro === "—" ? "#2a2a2a" : "#d1fae5" }}>{row.pro}</div>
              <div className="p-4 text-center font-mono" style={{ color: row.team === "✓" ? "#22c55e" : row.team === "—" ? "#2a2a2a" : "#d1d5db" }}>{row.team}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-20">
        <h2 className="text-xl font-bold font-mono mb-8 text-center" style={{ color: "#ededed" }}>
          Frequently asked questions
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {faq.map((item) => (
            <div key={item.q} className="rounded-lg border p-5" style={{ borderColor: "#1f1f1f", background: "#0d0d0d" }}>
              <h3 className="font-mono font-semibold text-sm mb-2" style={{ color: "#ededed" }}>
                {item.q}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center rounded-xl border p-10" style={{ borderColor: "#1f1f1f", background: "#0d0d0d" }}>
        <h2 className="text-2xl font-bold font-mono mb-3" style={{ color: "#ededed" }}>
          Ready to test your prompts?
        </h2>
        <p className="text-sm mb-6" style={{ color: "#9ca3af" }}>
          Free tier. No credit card. Up and running in 5 minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/docs"
            className="px-6 py-3 rounded font-mono font-semibold text-sm"
            style={{ background: "#22c55e", color: "#0a0a0a" }}
          >
            Start Free →
          </Link>
          <a
            href="mailto:hello@promptassert.dev"
            className="px-6 py-3 rounded font-mono font-semibold text-sm border"
            style={{ borderColor: "#2a2a2a", color: "#ededed" }}
          >
            Talk to us →
          </a>
        </div>
      </div>
    </div>
  </>
  );
}
