import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught an error:", error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="min-h-screen flex items-center justify-center bg-canvas px-6 text-center text-ink-primary">
            <div className="max-w-md space-y-3 border border-border-subtle bg-surface p-8 rounded-lg">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Render error
              </p>
              <h1 className="text-xl font-semibold">Something interrupted this view.</h1>
              <p className="text-sm text-ink-secondary">
                Reload the page to restore the portfolio.
              </p>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
