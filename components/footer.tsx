export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container flex flex-col items-center justify-between gap-3 py-8 text-center sm:flex-row sm:text-left">
        <p className="font-mono text-xs text-muted-foreground">
          {"// Amit Rajegaonkar · 2026"}
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          Backend · Applied AI · System design · Product engineering
        </p>
      </div>
    </footer>
  );
}
