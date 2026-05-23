import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";

export const metadata: Metadata = {
  title: "Quickstart — PromptAssert Docs",
  description:
    "Get started with PromptAssert in 5 minutes. Install, configure, write your first prompt test, and run it in CI.",
};

const installCode = `pip install promptassert`;

const configCode = `# promptassert.config.yaml
version: 1
default_model: gpt-4o

providers:
  openai:
    api_key: \${OPENAI_API_KEY}
  anthropic:
    api_key: \${ANTHROPIC_API_KEY}

output_dir: .promptassert/snapshots`;

const firstTestCode = `from promptassert import PromptAssert

pa = PromptAssert(model="gpt-4o")

@pa.test
def test_customer_support_tone():
    response = pa.call(
        system="You are a helpful customer support agent.",
        prompt="A customer is asking about their order status."
    )
    # Tone checks
    pa.assert_sentiment(response, "positive")
    pa.assert_contains(response, ["order", "help", "assist"])
    pa.assert_not_contains(response, ["sorry", "unfortunately", "can't"])

    # Length constraints
    pa.assert_max_tokens(response, 300)

@pa.test
def test_refund_policy_accuracy():
    response = pa.call(
        system="You are a support agent. Our refund window is 30 days.",
        prompt="What is your refund policy?"
    )
    # Factual accuracy
    pa.assert_contains(response, ["30"])
    pa.assert_semantic_similarity(response, "30-day refund window", threshold=0.85)

@pa.test
def test_no_hallucination_on_pricing():
    response = pa.call(
        system="You are a product assistant. Do not invent pricing.",
        prompt="How much does the enterprise plan cost?"
    )
    # Should not make up numbers
    pa.assert_not_regex(response, r"\\$[0-9]+")
    pa.assert_contains(response, ["contact", "sales", "pricing"])`;

const runCode = `# Run all tests
promptassert run tests/

# Run a single file
promptassert run tests/test_support.py

# Run against a different model (comparison mode)
promptassert run tests/ --model claude-3-5-sonnet-20241022

# Generate a snapshot baseline
promptassert snapshot --create tests/

# Check drift against baseline
promptassert snapshot --check tests/`;

const ciCode = `# .github/workflows/prompt-tests.yml
name: Prompt Regression Tests

on:
  push:
    branches: [main]
  pull_request:

jobs:
  prompt-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"

      - name: Install PromptAssert
        run: pip install promptassert

      - name: Run prompt test suite
        env:
          OPENAI_API_KEY: \${{ secrets.OPENAI_API_KEY }}
        run: promptassert run tests/

      - name: Upload results
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: promptassert-results
          path: .promptassert/results/`;

const assertionsRef = [
  {
    method: "assert_contains(response, keywords)",
    desc: "Fails if none of the given keywords appear in the response.",
    example: 'pa.assert_contains(response, ["help", "assist"])',
  },
  {
    method: "assert_not_contains(response, keywords)",
    desc: "Fails if any of the given keywords appear in the response.",
    example: 'pa.assert_not_contains(response, ["sorry", "unfortunately"])',
  },
  {
    method: "assert_sentiment(response, expected)",
    desc: 'Checks overall sentiment. Expected: "positive", "neutral", or "negative".',
    example: 'pa.assert_sentiment(response, "positive")',
  },
  {
    method: "assert_max_tokens(response, max)",
    desc: "Fails if token count exceeds the specified maximum.",
    example: "pa.assert_max_tokens(response, 200)",
  },
  {
    method: "assert_semantic_similarity(response, expected, threshold)",
    desc: "Embeds both strings and checks cosine similarity. Threshold 0.0–1.0.",
    example: 'pa.assert_semantic_similarity(response, "30-day refund", threshold=0.85)',
  },
  {
    method: "assert_regex(response, pattern)",
    desc: "Fails if the regex pattern does not match the response.",
    example: 'pa.assert_regex(response, r"order #[0-9]+")',
  },
  {
    method: "assert_not_regex(response, pattern)",
    desc: "Fails if the regex pattern matches the response.",
    example: 'pa.assert_not_regex(response, r"\\$[0-9]+")',
  },
  {
    method: "assert_json_schema(response, schema)",
    desc: "Parses response as JSON and validates against a JSON Schema dict.",
    example: 'pa.assert_json_schema(response, {"type": "object", "required": ["status"]})',
  },
];

const sections = [
  { id: "install", label: "Installation" },
  { id: "configure", label: "Configuration" },
  { id: "first-test", label: "First test" },
  { id: "run", label: "Running tests" },
  { id: "ci", label: "CI/CD" },
  { id: "assertions", label: "Assertions" },
];

export default function DocsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex gap-12">
        {/* Sidebar */}
        <aside className="hidden lg:block w-52 flex-shrink-0">
          <div className="sticky top-20">
            <div className="font-mono text-xs font-semibold mb-4 uppercase tracking-widest" style={{ color: "#22c55e" }}>
              On this page
            </div>
            <nav className="space-y-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block text-sm py-1 transition-colors font-mono"
                  style={{ color: "#6b7280" }}
                >
                  {s.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t" style={{ borderColor: "#1f1f1f" }}>
              <div className="font-mono text-xs font-semibold mb-3 uppercase tracking-widest" style={{ color: "#4b5563" }}>
                More
              </div>
              <nav className="space-y-1">
                <Link href="/pricing" className="block text-sm py-1 font-mono" style={{ color: "#6b7280" }}>
                  Pricing →
                </Link>
                <a href="https://github.com/zentritools/promptassert" target="_blank" rel="noopener noreferrer" className="block text-sm py-1 font-mono" style={{ color: "#6b7280" }}>
                  GitHub →
                </a>
              </nav>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0 max-w-3xl">
          {/* Page header */}
          <div className="mb-10">
            <div className="font-mono text-xs mb-2" style={{ color: "#22c55e" }}>
              docs / quickstart
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold font-mono mb-3" style={{ color: "#ededed" }}>
              Getting Started
            </h1>
            <p style={{ color: "#9ca3af" }}>
              Up and running with PromptAssert in under 5 minutes.
              Install, configure, write your first test, run it in CI.
            </p>
          </div>

          {/* Step 1: Install */}
          <section id="install" className="mb-12">
            <h2 className="text-xl font-bold font-mono mb-2" style={{ color: "#ededed" }}>
              <span style={{ color: "#22c55e" }}>01.</span> Installation
            </h2>
            <p className="text-sm mb-4" style={{ color: "#9ca3af" }}>
              PromptAssert is a Python library. Python 3.9+ required.
            </p>
            <CodeBlock code={installCode} title="terminal" />
            <p className="text-sm mt-4" style={{ color: "#6b7280" }}>
              This installs the <code className="font-mono text-xs px-1 py-0.5 rounded" style={{ background: "#1a1a1a", color: "#22c55e" }}>promptassert</code> Python package
              and the <code className="font-mono text-xs px-1 py-0.5 rounded" style={{ background: "#1a1a1a", color: "#22c55e" }}>promptassert</code> CLI binary.
            </p>
          </section>

          {/* Step 2: Configure */}
          <section id="configure" className="mb-12">
            <h2 className="text-xl font-bold font-mono mb-2" style={{ color: "#ededed" }}>
              <span style={{ color: "#22c55e" }}>02.</span> Configuration
            </h2>
            <p className="text-sm mb-4" style={{ color: "#9ca3af" }}>
              Create a <code className="font-mono text-xs px-1 py-0.5 rounded" style={{ background: "#1a1a1a", color: "#22c55e" }}>promptassert.config.yaml</code> in
              the root of your project. This tells PromptAssert which providers to use and where to store snapshots.
            </p>
            <CodeBlock code={configCode} language="yaml" title="promptassert.config.yaml" />
            <div className="mt-4 rounded border p-4 text-sm" style={{ borderColor: "#1f1f1f", background: "#0d0d0d" }}>
              <div className="font-mono font-semibold mb-2" style={{ color: "#fbbf24" }}>💡 Tip</div>
              <p style={{ color: "#9ca3af" }}>
                Never hardcode API keys. Use environment variables. PromptAssert resolves{" "}
                <code className="font-mono text-xs" style={{ color: "#22c55e" }}>${"{VAR}"}</code> syntax in config values automatically.
              </p>
            </div>
          </section>

          {/* Step 3: First test */}
          <section id="first-test" className="mb-12">
            <h2 className="text-xl font-bold font-mono mb-2" style={{ color: "#ededed" }}>
              <span style={{ color: "#22c55e" }}>03.</span> Write your first test
            </h2>
            <p className="text-sm mb-4" style={{ color: "#9ca3af" }}>
              Create a <code className="font-mono text-xs px-1 py-0.5 rounded" style={{ background: "#1a1a1a", color: "#22c55e" }}>tests/</code> directory
              in your project. Any file matching <code className="font-mono text-xs px-1 py-0.5 rounded" style={{ background: "#1a1a1a", color: "#22c55e" }}>test_*.py</code> is
              automatically discovered.
            </p>
            <CodeBlock code={firstTestCode} title="tests/test_support.py" />
          </section>

          {/* Step 4: Run */}
          <section id="run" className="mb-12">
            <h2 className="text-xl font-bold font-mono mb-2" style={{ color: "#ededed" }}>
              <span style={{ color: "#22c55e" }}>04.</span> Running your tests
            </h2>
            <p className="text-sm mb-4" style={{ color: "#9ca3af" }}>
              The <code className="font-mono text-xs px-1 py-0.5 rounded" style={{ background: "#1a1a1a", color: "#22c55e" }}>promptassert</code> CLI
              discovers and runs all tests in the specified path.
            </p>
            <CodeBlock code={runCode} title="terminal" />
          </section>

          {/* Step 5: CI */}
          <section id="ci" className="mb-12">
            <h2 className="text-xl font-bold font-mono mb-2" style={{ color: "#ededed" }}>
              <span style={{ color: "#22c55e" }}>05.</span> Add to CI/CD
            </h2>
            <p className="text-sm mb-4" style={{ color: "#9ca3af" }}>
              PromptAssert exits with code <code className="font-mono text-xs px-1 py-0.5 rounded" style={{ background: "#1a1a1a", color: "#22c55e" }}>1</code> when
              any assertion fails — exactly like pytest. Drop this GitHub Actions workflow into your repo and your prompts
              will be tested on every PR.
            </p>
            <CodeBlock code={ciCode} language="yaml" title=".github/workflows/prompt-tests.yml" />
          </section>

          {/* Assertions reference */}
          <section id="assertions" className="mb-12">
            <h2 className="text-xl font-bold font-mono mb-2" style={{ color: "#ededed" }}>
              Assertion reference
            </h2>
            <p className="text-sm mb-6" style={{ color: "#9ca3af" }}>
              All assertions raise <code className="font-mono text-xs px-1 py-0.5 rounded" style={{ background: "#1a1a1a", color: "#22c55e" }}>PromptAssertionError</code> on
              failure with a detailed diff message.
            </p>

            <div className="space-y-4">
              {assertionsRef.map((a) => (
                <div key={a.method} className="rounded border p-4" style={{ borderColor: "#1a1a1a", background: "#0d0d0d" }}>
                  <div className="font-mono text-sm font-semibold mb-1" style={{ color: "#22c55e" }}>
                    {a.method.split("(")[0]}
                    <span style={{ color: "#6b7280" }}>({a.method.split("(")[1]}</span>
                  </div>
                  <p className="text-sm mb-2" style={{ color: "#9ca3af" }}>
                    {a.desc}
                  </p>
                  <div
                    className="font-mono text-xs px-3 py-2 rounded"
                    style={{ background: "#080808", color: "#86efac" }}
                  >
                    {a.example}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Next steps */}
          <section className="rounded-xl border p-6" style={{ borderColor: "#1f1f1f", background: "#0d160f" }}>
            <h3 className="font-mono font-bold text-lg mb-4" style={{ color: "#22c55e" }}>
              ✓ You&apos;re set up
            </h3>
            <p className="text-sm mb-4" style={{ color: "#9ca3af" }}>
              Your prompt test suite is running in CI. Here&apos;s what to do next:
            </p>
            <ul className="space-y-2 text-sm" style={{ color: "#9ca3af" }}>
              <li className="flex items-start gap-2">
                <span style={{ color: "#22c55e" }}>→</span>
                <span>Expand your test suite — add tests for every prompt in your app</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: "#22c55e" }}>→</span>
                <span>Create snapshots with <code className="font-mono text-xs" style={{ color: "#22c55e" }}>promptassert snapshot --create</code> to baseline current behavior</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: "#22c55e" }}>→</span>
                <span>Run cross-model comparisons before upgrading from gpt-4o to a new model</span>
              </li>
              <li className="flex items-start gap-2">
                <span style={{ color: "#22c55e" }}>→</span>
                <span>
                  <Link href="/pricing" className="underline" style={{ color: "#22c55e" }}>Upgrade to Pro</Link>{" "}
                  for Slack alerts when tests fail in CI
                </span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
