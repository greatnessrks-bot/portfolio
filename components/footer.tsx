export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Greatness Ahamefule. Built with Next.js.
      </div>
    </footer>
  );
}