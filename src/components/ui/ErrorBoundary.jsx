import { Component } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import SurfaceCard from './SurfaceCard';
import Button from './Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log safely without exposing stack traces to end users in the UI
    console.error('SkyCast UI Error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#061124] p-6 text-slate-100">
          <SurfaceCard className="w-full max-w-md p-8 text-center">
            <AlertTriangle className="mx-auto mb-4 h-12 w-12 text-amber-400" />
            <h1 className="text-xl font-bold text-white">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              SkyCast ran into an unexpected display error. Your saved data is safe.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button onClick={this.handleReset}>
                <RotateCcw className="h-4 w-4" />
                Try Again
              </Button>
              <Button
                variant="secondary"
                onClick={() => window.location.reload()}
              >
                Reload App
              </Button>
            </div>
          </SurfaceCard>
        </div>
      );
    }

    return this.props.children;
  }
}