import { Routes, Route } from 'react-router-dom';
import Navbar from './sections/Navbar';
import Footer from './sections/Footer';
import HomePage from './sections/HomePage';
import ClassDetail from './sections/ClassDetail';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE]">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/class/:id" element={<ClassDetail />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
