import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { CourseProgram } from './components/CourseProgram';
import { WhySpecial } from './components/WhySpecial';
import { Details } from './components/Details';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <Features />
      <CourseProgram />
      <WhySpecial />
      <Details />
      <Footer />
    </div>
  );
}
