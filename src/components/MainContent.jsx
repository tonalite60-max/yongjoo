import Hero from './Hero';
import Tags from './Tags';
import VideoGrid from './VideoGrid';
import Highlights from './Highlights';
import Footer from './Footer';

export default function MainContent() {
  return (
    <main className="lg:ml-20 pt-16 min-h-screen">
      <Hero />
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <Tags />
        <VideoGrid />
        <Highlights />
      </div>
      <Footer />
    </main>
  );
}
