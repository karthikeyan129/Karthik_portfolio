import { Component } from 'react';
import { logger } from '../lib/logger';

/**
 * Catches render errors in the React tree, reports them through the structured
 * logger (which can forward to an error-tracking endpoint) and shows a
 * recoverable fallback instead of a blank page.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    logger.error('react-render-error', {
      error,
      componentStack: info?.componentStack,
    });
  }

  handleReload = () => {
    const { onReload } = this.props;
    if (typeof onReload === 'function') {
      onReload();
    } else {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) return this.props.fallback;
      return (
        <div
          role="alert"
          className="min-h-screen bg-dark text-textPrimary flex items-center justify-center p-6"
        >
          <div className="glass-card max-w-lg w-full p-8 text-center border border-white/10">
            <p className="text-neon font-mono text-sm tracking-widest mb-3">
              &lt;ERROR_BOUNDARY /&gt;
            </p>
            <h1 className="text-2xl font-bold text-white font-display mb-3">
              Something went wrong
            </h1>
            <p className="text-textSecondary font-light mb-6">
              An unexpected error occurred while rendering this page. Please reload to try again.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="btn-primary justify-center mx-auto"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
