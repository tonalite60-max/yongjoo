import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

export default function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased min-h-screen text-white">
      <Navbar />
      <Sidebar />
      <MainContent />
    </div>
  );
}
