export function Footer() {
  return (
    <footer className="border-t border-dashed border-border">
      <div className="mx-auto flex max-w-8xl flex-wrap items-center justify-between gap-2 border-x border-dashed border-border px-6 py-5 text-xs text-muted-foreground">
        <span>adbsjs</span>
        <div className="flex items-center gap-4 font-mono">
          <a
            href="https://github.com/yogendrarana/adbsjs"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
