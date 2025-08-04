import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-dance.jpg";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Elegant dancer in motion" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-6xl md:text-8xl font-light mb-6 text-warm-white">
          Dance Your
          <span className="block hero-text font-bold">Dreams</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-warm-white/90 mb-8 font-light leading-relaxed">
          Where artistry meets excellence. Join our world-class instructors 
          and discover the dancer within you.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="luxury" size="lg" className="text-lg px-8 py-4">
            Start Your Journey
          </Button>
          <Button variant="elegantOutline" size="lg" className="text-lg px-8 py-4">
            View Classes
          </Button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-warm-white/70">
        <div className="animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;