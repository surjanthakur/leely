import { Footer } from '../components/export.js';
import { HomePage } from '../pages/export.js';
import { ToastContainer } from 'react-toastify';
import { Navbar } from '../components/export.js';

export default function MainLayout() {
  return (
    <>
      <main className="min-h-screen">
        <Navbar />
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
        />
        <HomePage />
      </main>
      <Footer />
    </>
  );
}
