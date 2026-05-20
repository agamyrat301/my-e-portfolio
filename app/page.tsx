import Navbar     from '@/app/components/Navbar';
import Hero        from '@/app/components/Hero';
import Program     from '@/app/components/Program';
import About       from '@/app/components/About';
import Courses     from '@/app/components/Courses';
import Resources   from '@/app/components/Resources';
import Conclusion  from '@/app/components/Conclusion';
import Footer      from '@/app/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <div className="section-divider" />
        <Program />

        <div className="section-divider" />
        <About />

        <div className="section-divider" />
        <Courses />

        <div className="section-divider" />
        <Resources />

        <div className="section-divider" />
        <Conclusion />
      </main>
      <Footer />
    </>
  );
}
