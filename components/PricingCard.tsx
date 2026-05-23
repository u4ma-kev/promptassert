import Link from "next/link";

interface PricingFeature {
  text: string;
  included: boolean;
}

interface PricingCardProps {
  tier: string;
  price: string;
  period?: string;
  description: string;
  features: PricingFeature[];
  cta: string;
  ctaLink: string;
  highlight?: boolean;
  badge?: string;
}

function isExternalLink(href: string) {
  return href.startsWith("mailto:") || href.startsWith("http");
}

export default function PricingCard({
  tier,
  price,
  period = "/mo",
  description,
  features,
  cta,
  ctaLink,
  highlight = false,
  badge,
}: PricingCardProps) {
  const ctaBtn = (
    <span
      className="block text-center py-2.5 rounded font-mono text-sm font-medium transition-all"
      style={
        highlight
          ? { background: "#22c55e", color: "#0a0a0a" }
          : { background: "#1a1a1a", color: "#ededed", border: "1px solid #2a2a2a" }
      }
    >
      {cta}
    </span>
  );

  return (
    <div
      className="rounded-xl border p-6 flex flex-col gap-5 relative"
      style={{
        borderColor: highlight ? "#22c55e" : "#1f1f1f",
        background: highlight ? "#0d160f" : "#0d0d0d",
        boxShadow: highlight ? "0 0 30px rgba(34,197,94,0.08)" : "none",
      }}
    >
      {badge && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-mono font-semibold px-3 py-1 rounded-full"
          style={{ background: "#22c55e", color: "#0a0a0a" }}
        >
          {badge}
        </div>
      )}

      <div>
        <div className="font-mono text-sm font-semibold mb-1" style={{ color: highlight ? "#22c55e" : "#9ca3af" }}>
          {tier}
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold font-mono" style={{ color: "#ededed" }}>
            {price}
          </span>
          {price !== "Free" && (
            <span className="font-mono text-sm" style={{ color: "#6b7280" }}>
              {period}
            </span>
          )}
        </div>
        <p className="text-sm mt-2" style={{ color: "#9ca3af" }}>
          {description}
        </p>
      </div>

      {isExternalLink(ctaLink) ? (
        <a href={ctaLink} rel="noopener noreferrer">
          {ctaBtn}
        </a>
      ) : (
        <Link href={ctaLink}>
          {ctaBtn}
        </Link>
      )}

      <ul className="space-y-3">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <span
              className="mt-0.5 font-mono flex-shrink-0"
              style={{ color: f.included ? "#22c55e" : "#4b5563" }}
            >
              {f.included ? "✓" : "✗"}
            </span>
            <span style={{ color: f.included ? "#d1d5db" : "#4b5563" }}>
              {f.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
