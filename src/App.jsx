import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import WhyUsSection from './components/WhyUsSection';
import CoursesSection from './components/CoursesSection';

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <WhyUsSection />
        <CoursesSection />
      </main>
    </div>
  );
}
