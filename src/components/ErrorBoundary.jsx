/**
 * ErrorBoundary.jsx
 * React class component that catches JS errors anywhere in the
 * component tree and displays a friendly fallback UI.
 */

import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    // In a production app, you might log to an error reporting service here
    console.error('[ErrorBoundary]', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-boundary__card">
            <div className="error-boundary__icon">⚠️</div>
            <h1 className="error-boundary__title">Something went wrong</h1>
            <p className="error-boundary__desc">
              An unexpected error occurred. Your work hasn't been lost. Try refreshing the page or clicking the button below.
            </p>
            {this.state.error && (
              <div className="error-boundary__detail">
                {this.state.error.toString()}
              </div>
            )}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                className="btn btn--primary"
                onClick={this.handleReset}
                id="error-boundary-retry-btn"
              >
                🔄 Try Again
              </button>
              <button
                className="btn btn--secondary"
                onClick={() => window.location.reload()}
                id="error-boundary-reload-btn"
              >
                ↺ Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
