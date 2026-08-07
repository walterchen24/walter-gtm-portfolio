import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-lg text-ink">
          Walter Chen
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-6 text-sm text-ink">
            <li>
              <Link
                href="/#work"
                className="transition-colors hover:text-accent hover:underline hover:underline-offset-4"
              >
                Work
              </Link>
            </li>
            <li>
              <Link
                href="/prototype"
                className="transition-colors hover:text-accent hover:underline hover:underline-offset-4"
              >
                Prototype
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="transition-colors hover:text-accent hover:underline hover:underline-offset-4"
              >
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
