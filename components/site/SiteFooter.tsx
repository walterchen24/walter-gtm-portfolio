export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-ink-muted sm:flex-row">
        <div className="flex items-center gap-6">
          <a
            href="mailto:walterchen15@gmail.com"
            className="transition-colors hover:text-accent hover:underline hover:underline-offset-4"
          >
            walterchen15@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/walterchen15"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent hover:underline hover:underline-offset-4"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/walterchen24"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent hover:underline hover:underline-offset-4"
          >
            GitHub
          </a>
        </div>
        <p>&copy; 2026 Walter Chen</p>
      </div>
    </footer>
  );
}
