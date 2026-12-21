import { ErrorBoundary } from 'react-error-boundary';
import ComponentFallbackError from './ComponentFallbackError.jsx';

// render the ErrorBoundary display UI
export default function RenderErrorBoundary({ children, onReset, resetKeys }) {
  return (
    <ErrorBoundary
      FallbackComponent={ComponentFallbackError}
      onReset={onReset}
      resetKeys={resetKeys}
    >
      {children} {/* do not block child components  */}
    </ErrorBoundary>
  );
}
