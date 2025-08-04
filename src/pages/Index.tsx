import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ClassesSection from "@/components/ClassesSection";
import InstructorsSection from "@/components/InstructorsSection";
import BookingSection from "@/components/BookingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="classes">
          <ClassesSection />
        </section>
        <section id="instructors">
          <InstructorsSection />
        </section>
        <section id="booking">
          <BookingSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
