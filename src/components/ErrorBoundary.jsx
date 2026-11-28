import React from "react";

const CONTACT_EMAIL = "collabs@elementsmediaworks.com";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error("EMW render error:", error, info);
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="ds-error" role="alert">
        <div className="ds-wrap ds-error__inner">
          <p className="ds-label">Elements Media Works</p>
          <h1 className="ds-h2">Something went wrong loading this view.</h1>
          <p className="ds-lede">
            Please refresh the page, or reach us directly at{" "}
            <a className="ds-link" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <div>
            <button
              className="ds-btn ds-btn--yellow"
              type="button"
              onClick={() => window.location.reload()}
            >
              Reload page<span className="ds-btn__arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
