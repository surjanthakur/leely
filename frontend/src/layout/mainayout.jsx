import { ToastContainer } from 'react-toastify';

import { Navbar, Footer } from '../components/indexComponents.js';
import HomePage from '../pages/HomePage.jsx';

export default function MainLayout() {
  return (
    <>
      <main
        className="
        selection:bg-yellow-200 selection:text-black
        dark:selection:bg-yellow-400 dark:selection:text-black
        flex min-h-screen flex-col bg-white
      "
      >
        <Navbar />
        <HomePage />
        <Footer />
      </main>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        newestOnTop
        theme="light"
        limit={3}
      />
    </>
  );
}
