import { ToastContainer } from 'react-toastify';

import { Navbar, Footer } from '../components/indexComponents.js';
import HomePage from '../pages/HomePage.jsx';

export default function MainLayout() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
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
