import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-center text-foreground">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center font-mono text-[40vw] font-semibold leading-none text-foreground/[0.03]"
      >
        404
      </p>
      <div className="relative z-10">
        <h1 className="text-3xl font-medium tracking-tight">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This page does not exist.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block text-sm text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
