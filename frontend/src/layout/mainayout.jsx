import { Navbar, Footer } from '../components/indexComponents.js';
import HomePage from '../pages/HomePage.jsx';
import { RenderErrorBoundary } from '../error/indexerrors.js';

export default function MainLayout() {
  return (
    <main
      className="
          flex min-h-screen flex-col bg-white
          selection:bg-yellow-200 selection:text-black dark:selection:bg-yellow-400 dark:selection:text-black
        "
    >
      <Navbar />
      <RenderErrorBoundary>
        <HomePage />
      </RenderErrorBoundary>
      <Footer />
    </main>
  );
}
