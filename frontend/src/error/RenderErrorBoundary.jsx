import { ErrorBoundary } from 'react-error-boundary';
import ComponentFallbackError from './ComponentFallbackError.jsx';

// render the ErrorBoundary display UI
export default function RenderErrorBoundary({ children, onReset, resetKeys }) {
  return (
    <ErrorBoundary
      FallbackComponent={ComponentFallbackError}
      onReset={onReset} // after errorboundary UI displays {ComponentFallbackError} it notifly when to reset the errornoundary component to retry failed render or api call {basically re-render the somponent again}
      resetKeys={resetKeys} // this key reset the triggered errorboundary
    >
      {children} {/* do not block child components  */}
    </ErrorBoundary>
  );
}
