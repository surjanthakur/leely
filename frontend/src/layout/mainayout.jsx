import { Suspense } from 'react';
import { ToastContainer } from 'react-toastify';

import { Navbar, Footer, HeroPage } from '../components/indexComponents.js';

function PageFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-live="polite">
      <span className="animate-pulse text-sm text-gray-500">Loading page...</span>
    </div>
  );
}

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Navigation */}
      <Suspense fallback={<div className="h-16" />}>
        <Navbar />
      </Suspense>

      {/* Notifications */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        newestOnTop
      />

      {/* Main content */}
      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <HeroPage />
        </Suspense>
      </main>

      {/* Footer */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
