import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowUpRight, Menu, ShieldCheck } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "JobShield AI — Verify Before You Apply" },
      { name: "description", content: "A clearer read on job and internship postings before you apply." },
      { name: "author", content: "JobShield AI" },
      { property: "og:title", content: "JobShield AI — Verify Before You Apply" },
      { property: "og:description", content: "A clearer read on job and internship postings before you apply." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="site-frame">
        <header className="site-header">
          <div className="site-header-inner">
            <Link to="/" className="brand-lockup" aria-label="JobShield AI home">
              <span className="brand-mark"><ShieldCheck aria-hidden="true" /></span>
              <span className="brand-name">JobShield <span>AI</span></span>
            </Link>
            <nav className="primary-nav" aria-label="Main navigation">
              <Link to="/dashboard" activeProps={{ className: "nav-link is-active" }} className="nav-link">Overview</Link>
              <Link to="/analyze" activeProps={{ className: "nav-link is-active" }} className="nav-link">Analyze</Link>
              <Link to="/history" activeProps={{ className: "nav-link is-active" }} className="nav-link">History</Link>
              <Link to="/about" activeProps={{ className: "nav-link is-active" }} className="nav-link">How it works</Link>
            </nav>
            <div className="header-actions">
              <span className="preview-status"><span className="status-dot" /> Preview mode</span>
              <Link to="/analyze" className="header-cta">Analyze a job <ArrowUpRight aria-hidden="true" /></Link>
            </div>
            <details className="mobile-menu">
              <summary aria-label="Open navigation"><Menu aria-hidden="true" /></summary>
              <nav aria-label="Mobile navigation">
                <Link to="/dashboard">Overview</Link>
                <Link to="/analyze">Analyze</Link>
                <Link to="/history">History</Link>
                <Link to="/about">How it works</Link>
              </nav>
            </details>
          </div>
        </header>
        <main className="site-main"><Outlet /></main>
        <footer className="site-footer">
          <div className="footer-inner">
            <Link to="/" className="brand-lockup footer-brand" aria-label="JobShield AI home">
              <span className="brand-mark"><ShieldCheck aria-hidden="true" /></span>
              <span className="brand-name">JobShield <span>AI</span></span>
            </Link>
            <p>Verify before you apply. AI can miss context—always confirm independently.</p>
            <nav aria-label="Footer navigation">
              <Link to="/about">About the model</Link>
              <Link to="/analyze">Analyze a job</Link>
            </nav>
          </div>
        </footer>
      </div>
    </QueryClientProvider>
  );
}
