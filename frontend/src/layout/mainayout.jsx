import { ToastContainer } from 'react-toastify';

import { Navbar, Footer } from '../components/indexComponents.js';
import HomePage from '../pages/HomePage.jsx';

const selectionClasses =
  'selection:bg-yellow-200 selection:text-black dark:selection:bg-yellow-400 dark:selection:text-black flex min-h-screen flex-col bg-white';

export default function MainLayout() {
  return (
    <main className={selectionClasses}>
      <Navbar />

      {/* Notifications */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        newestOnTop
      />
      <HomePage />
      <Footer />
    </main>
  );
}
