import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import PricingCard from "@/components/PricingCard";

const heroCode = `from promptassert import PromptAssert

pa = PromptAssert(model="gpt-4o")

@pa.test
def test_customer_support_tone():
    response = pa.call("You are a helpful assistant. Be professional.")
    pa.assert_contains(response, ["help", "assist"])
    pa.assert_not_contains(response, ["sorry", "unfortunately"])
    pa.assert_sentiment(response, "positive")
    pa.assert_max_tokens(response, 200)`;

const features = [
  {
    icon: "✓",
    title: "Provider agnostic",
    desc: "Works with OpenAI, Anthropic, Google, Cohere, or any LLM with a compatible API.",
    color: "#22c55e",
  },
  {
    icon: "⚙",
    title: "CI/CD ready",
    desc: "GitHub Actions, GitLab CI, Jenkins, CircleCI — run your prompt suite anywhere in the pipeline.",
    color: "#22c55e",
  },
  {
    icon: "∿",
    title: "Rich assertions",
    desc: "Semantic similarity, sentiment scoring, regex matching, contains/not-contains, token limits.",
    color: "#22c55e",
  },
  {
    icon: "⬡",
    title: "Snapshot testing",
    desc: "Baseline your outputs and automatically alert on meaningful behavioral drift across versions.",
    color: "#22c55e",
  },
  {
    icon: "⇄",
    title: "Model comparison",
    desc: "Run the same test suite against gpt-4o, claude-3-5-sonnet, gemini-pro — see which model passes.",
    color: "#22c55e",
  },
  {
    icon: "⚡",
    title: "Zero-config start",
    desc: "pip install promptassert. Write your first test in under 5 minutes. No infrastructure needed.",
    color: "#22c55e",
  },
];

const steps = [
  {
    num: "01",
    title: "Write assertions",
    desc: "Define expected behaviors for your prompts using familiar test syntax. If it should always be professional, assert it. If it should never say sorry, assert that too.",
  },
  {
    num: "02",
    title: "Run in CI",
    desc: "Execute your prompt test suite on every commit, every model update, every prompt change. Integrate with GitHub Actions in two lines of YAML.",
  },
  {
    num: "03",
    title: "Catch regressions",
    desc: "Get instant alerts when LLM behavior drifts from what you expect. See exactly which assertion failed, why, and what the model returned.",
  },
];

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
      { text: "Community support", included: true },
      { text: "Slack / webhook alerts", included: false },
      { text: "Team dashboard", included: false },
      { text: "SSO", included: false },
    ],
    cta: "Start free →",
    ctaLink: "/docs",
  },
  {
    tier: "Pro",
    price: "$19",
    description: "For engineers shipping AI features who need real CI coverage.",
    features: [
      { text: "50,000 assertions / month", included: true },
      { text: "Unlimited projects", included: true },
      { text: "All assertion types", included: true },
      { text: "CLI + Python SDK", included: true },
      { text: "Priority support", included: true },
      { text: "Slack & webhook alerts", included: true },
      { text: "Team dashboard", included: false },
      { text: "SSO", included: false },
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
      { text: "SLA support", included: true },
      { text: "Slack & webhook alerts", included: true },
      { text: "Team dashboard", included: true },
      { text: "SSO", included: true },
    ],
    cta: "Get Team →",
    ctaLink: "mailto:sales@promptassert.dev?subject=PromptAssert%20Team%20Plan%20Inquiry",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border rounded-full px-3 py-1 text-xs font-mono mb-6"
            style={{ borderColor: "#1f1f1f", color: "#22c55e", background: "#0d160f" }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#22c55e" }} />
            AI Testing · Prompt Regression · LLM QA
          </div>

          {/* H1 */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-mono mb-5 leading-tight"
            style={{ color: "#ededed" }}>
            <span style={{ color: "#22c55e" }}>assert</span>
            <span style={{ color: "#9ca3af" }}>(</span>
            <span style={{ color: "#fbbf24" }}>prompt_output</span>
            <span style={{ color: "#9ca3af" }}> == </span>
            <span style={{ color: "#c084fc" }}>expected</span>
            <span style={{ color: "#9ca3af" }}>)</span>
          </h1>

          {/* Subhead */}
          <p className="text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
            style={{ color: "#9ca3af" }}>
            PromptAssert catches prompt regressions before they reach production.{" "}
            Write test assertions for your LLM outputs — run them in CI, on every model update,
            on every prompt change.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/docs"
              className="px-6 py-3 rounded font-mono font-semibold text-sm transition-all"
              style={{ background: "#22c55e", color: "#0a0a0a" }}
            >
              Start Free →
            </Link>
            <a
              href="https://github.com/zentritools/promptassert"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded font-mono font-semibold text-sm border transition-all"
              style={{ borderColor: "#2a2a2a", color: "#ededed", background: "transparent" }}
            >
              View on GitHub →
            </a>
          </div>
        </div>

        {/* Code snippet */}
        <div className="max-w-2xl mx-auto">
          <CodeBlock code={heroCode} title="test_support.py" />
        </div>

        {/* Terminal output below code */}
        <div className="max-w-2xl mx-auto mt-3 rounded-lg border px-4 py-3 font-mono text-xs"
          style={{ borderColor: "#1f1f1f", background: "#080808" }}>
          <div className="flex items-center gap-4">
            <span style={{ color: "#22c55e" }}>✓</span>
            <span style={{ color: "#6b7280" }}>$ promptassert run tests/</span>
          </div>
          <div className="mt-2 space-y-1">
            <div><span style={{ color: "#22c55e" }}>PASS</span><span style={{ color: "#4b5563" }}> test_customer_support_tone</span></div>
            <div><span style={{ color: "#22c55e" }}>PASS</span><span style={{ color: "#4b5563" }}> test_refund_policy_accuracy</span></div>
            <div><span style={{ color: "#ef4444" }}>FAIL</span><span style={{ color: "#4b5563" }}> test_escalation_tone — assert_not_contains failed: found &quot;unfortunately&quot;</span></div>
            <div className="mt-2" style={{ color: "#6b7280" }}>3 tests · 2 passed · <span style={{ color: "#ef4444" }}>1 failed</span> · 4.2s</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t" style={{ borderColor: "#1f1f1f" }}>
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold font-mono mb-3" style={{ color: "#ededed" }}>
            How it works
          </h2>
          <p className="text-sm" style={{ color: "#6b7280" }}>
            Same mental model as unit tests. Applied to prompts.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="rounded-lg border p-6" style={{ borderColor: "#1f1f1f", background: "#0d0d0d" }}>
              <div className="font-mono text-4xl font-bold mb-3" style={{ color: "#1f1f1f" }}>
                {step.num}
              </div>
              <h3 className="font-mono font-semibold text-base mb-2" style={{ color: "#22c55e" }}>
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t" style={{ borderColor: "#1f1f1f" }}>
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold font-mono mb-3" style={{ color: "#ededed" }}>
            Everything you need to test AI behavior
          </h2>
          <p className="text-sm max-w-xl mx-auto" style={{ color: "#6b7280" }}>
            Rich assertion primitives, provider-agnostic runtime, built for the CI pipelines you already use.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-lg border p-5 flex gap-4"
              style={{ borderColor: "#1a1a1a", background: "#0d0d0d" }}
            >
              <span className="text-xl flex-shrink-0 mt-0.5 font-mono" style={{ color: f.color }}>
                {f.icon}
              </span>
              <div>
                <h3 className="font-mono font-semibold text-sm mb-1" style={{ color: "#ededed" }}>
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t" style={{ borderColor: "#1f1f1f" }}>
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold font-mono mb-3" style={{ color: "#ededed" }}>
            Simple, honest pricing
          </h2>
          <p className="text-sm" style={{ color: "#6b7280" }}>
            Start free. Scale when you need it.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {pricing.map((plan) => (
            <PricingCard key={plan.tier} {...plan} />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t text-center" style={{ borderColor: "#1f1f1f" }}>
        <div className="max-w-xl mx-auto">
          <div className="font-mono text-xs mb-4" style={{ color: "#22c55e" }}>
            $ promptassert init
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-mono mb-4" style={{ color: "#ededed" }}>
            Your prompts deserve tests too.
          </h2>
          <p className="text-sm mb-8" style={{ color: "#9ca3af" }}>
            Start with PromptAssert free — no credit card required. Up and running in 5 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/docs"
              className="px-6 py-3 rounded font-mono font-semibold text-sm"
              style={{ background: "#22c55e", color: "#0a0a0a" }}
            >
              Start Free →
            </Link>
            <Link
              href="/pricing"
              className="px-6 py-3 rounded font-mono font-semibold text-sm border"
              style={{ borderColor: "#2a2a2a", color: "#ededed" }}
            >
              Compare plans
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
