type ProofItem = {
  category: string;
  statement: string;
  href: string;
};

/**
 * Three columns of proof on md+ screens, stacked below. Each item is a
 * single anchor covering the whole card, with a quiet (text-color-only)
 * hover instead of a heavy treatment.
 */
export default function ProofStrip({ items }: { items: ProofItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
      {items.map((item) => (
        <li key={`${item.category}-${item.href}`} className="border-t border-line pt-4">
          <a href={item.href} className="group block">
            <span className="block text-xs font-medium uppercase tracking-wide text-ink-muted transition-colors group-hover:text-accent">
              {item.category}
            </span>
            <span className="mt-2 block max-w-[38ch] text-sm text-ink transition-colors group-hover:text-accent">
              {item.statement}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
