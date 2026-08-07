import type { DemoListing } from "@/data/prototype/sb-demo";

const METRIC_LABEL_CLASS = "text-xs font-medium uppercase tracking-wide text-ink-muted";
const METRIC_VALUE_CLASS = "mt-1 font-medium tabular-nums text-ink";

/** The hypothetical listing at the top of the pipeline: identity, metrics, background, seller constraints. */
export default function ListingCard({ listing }: { listing: DemoListing }) {
  return (
    <div className="rounded-lg border border-line p-6 sm:p-8">
      <h2 className="font-serif text-2xl text-ink sm:text-3xl">{listing.name}</h2>
      <p className="mt-1 text-ink-muted">
        {listing.industry} · {listing.region}
      </p>

      <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {listing.metrics.map((metric) => (
          <div key={metric.label}>
            <dt className={METRIC_LABEL_CLASS}>{metric.label}</dt>
            <dd className={METRIC_VALUE_CLASS}>{metric.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 space-y-3">
        {listing.background.map((paragraph) => (
          <p key={paragraph} className="text-sm text-ink-muted">
            {paragraph}
          </p>
        ))}
      </div>

      <p className="mt-6 border-t border-line pt-4 text-sm text-ink">
        <span className={METRIC_LABEL_CLASS}>Seller constraints: </span>
        {listing.sellerGoal}
      </p>
    </div>
  );
}
