import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Gallery = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-20 px-6 bg-warm-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-light text-deep-charcoal mb-4">
                Our <span className="hero-text font-bold">Gallery</span>
              </h1>
              <p className="text-xl text-soft-gray max-w-2xl mx-auto">
                Explore moments captured from our dance classes, performances, and special events.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Gallery content will be added here */}
              <div className="aspect-square bg-accent/10 rounded-lg flex items-center justify-center">
                <p className="text-soft-gray">Gallery coming soon</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;