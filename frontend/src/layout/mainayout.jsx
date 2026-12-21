import { Navbar, Footer } from '../components/indexComponents.js';
import HomePage from '../pages/HomePage.jsx';

export default function MainLayout() {
  return (
    <main
      className="
          flex min-h-screen flex-col bg-white
          selection:bg-yellow-200 selection:text-black dark:selection:bg-yellow-400 dark:selection:text-black
        "
    >
      <Navbar />
      <HomePage />
      <Footer />
    </main>
  );
}
