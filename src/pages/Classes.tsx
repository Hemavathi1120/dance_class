import Navigation from "@/components/Navigation";
import ClassesSection from "@/components/ClassesSection";
import Footer from "@/components/Footer";

const Classes = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <ClassesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Classes;