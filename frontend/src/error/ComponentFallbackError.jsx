import { ArrowsRotate, AlertTriangle2 } from 'reicon-react';

export default function ComponentFallbackError({ error, resetErrorBoundary }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 p-6">
      <h2 className="text-xl font-bold">
        <AlertTriangle2 className="text-red-500" size={24} />
        Something went wrong!
      </h2>

      <p className="text-orange-500">{error.message}</p>

      <button
        onClick={resetErrorBoundary}
        className=" flex flex-col rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Try Again&nbsp;
        <ArrowsRotate size={24} />
      </button>
    </div>
  );
}
