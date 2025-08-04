import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const AboutSection = () => {
  const navigate = useNavigate();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // In a real implementation, this data would come from Firestore
  const aboutContent = {
    mission: "At Rhythm Refined Dances, we believe dance is more than movement—it's an expression of the soul. Our mission is to nurture technical excellence while inspiring creative confidence in every student.",
    foundingYear: "2018",
    stats: [
      { value: "1200+", label: "Students Taught" },
      { value: "24", label: "Professional Instructors" },
      { value: "18", label: "Dance Styles" }
    ],
    // In a production app, these would be Cloudinary URLs
    images: [
      "/src/assets/dance-classes.jpg",
      "/src/assets/instructor-1.jpg",
      "/src/assets/instructor-2.jpg",
      "/src/assets/hero-dance.jpg"
    ]
  };

  // Auto-scroll carousel effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current) {
        setCurrentIndex((prevIndex) => 
          prevIndex === aboutContent.images.length - 1 ? 0 : prevIndex + 1
        );
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [aboutContent.images.length]);

  // Animation for text elements on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".about-animate");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section id="about" className="py-24 px-6 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-10">
            <div>
              <h2 className="text-sm uppercase text-accent tracking-wider mb-2 about-animate opacity-0">
                About The Academy
              </h2>
              <h3 className="text-4xl md:text-5xl font-light text-deep-charcoal mb-6 about-animate opacity-0">
                Elevating <span className="hero-text font-bold">Dance</span> Since {aboutContent.foundingYear}
              </h3>
              <p className="text-xl text-soft-gray leading-relaxed about-animate opacity-0">
                {aboutContent.mission}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 about-animate opacity-0">
              {aboutContent.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold hero-text">{stat.value}</p>
                  <p className="text-soft-gray text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="about-animate opacity-0">
              <Button 
                variant="ghost" 
                className="group text-deep-charcoal hover:text-accent px-0"
                onClick={() => navigate('/instructors')}
              >
                Meet Our Instructors
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Right Column - Image Carousel */}
          <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-lg luxury-shadow about-animate opacity-0">
            <div 
              ref={carouselRef} 
              className="absolute inset-0 w-full h-full transition-all duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
                display: 'flex',
                width: `${aboutContent.images.length * 100}%`
              }}
            >
              {aboutContent.images.map((image, index) => (
                <div 
                  key={index} 
                  className="relative w-full h-full flex-shrink-0"
                >
                  <img 
                    src={image} 
                    alt={`Academy life ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-primary/30"></div>
                </div>
              ))}
            </div>

            {/* Carousel indicators */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {aboutContent.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentIndex === index
                      ? "bg-accent w-6"
                      : "bg-warm-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
