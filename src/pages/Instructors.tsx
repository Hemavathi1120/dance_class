import Navigation from "@/components/Navigation";
import InstructorsSection from "@/components/InstructorsSection";
import Footer from "@/components/Footer";

const Instructors = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <InstructorsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Instructors;