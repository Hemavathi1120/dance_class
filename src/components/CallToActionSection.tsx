import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const CallToActionSection = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  // Animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.querySelector(".cta-section");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section className="py-32 px-6 relative overflow-hidden cta-section">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-deep-charcoal to-deep-charcoal/90"></div>

        {/* Animated floating shapes */}
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-30"
              style={{
                backgroundColor: i % 2 === 0 ? 'hsl(var(--luxury-gold))' : 'hsl(var(--accent))',
                width: `${20 + Math.random() * 50}px`,
                height: `${20 + Math.random() * 50}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float-${i % 4} ${10 + Math.random() * 20}s infinite ease-in-out`,
                animationDelay: `${Math.random() * 5}s`,
                filter: 'blur(8px)',
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div 
          className={`text-center transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-5xl md:text-7xl font-light text-warm-white mb-6">
            Begin Your Dance 
            <span className="block hero-text font-bold mt-2">Journey Today</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-warm-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Take the first step towards mastering the art of dance with our expert instructors and supportive community.
          </p>
          
          <div className="relative inline-block group">
            <div 
              className="absolute inset-0 rounded-full bg-accent blur-lg group-hover:blur-xl opacity-70 group-hover:opacity-90 transition-all duration-300 transform group-hover:scale-110"
            ></div>
            
            <Button
              variant="luxury"
              size="lg"
              className="relative text-xl px-12 py-8 shadow-2xl hover:scale-105 transform transition-all duration-300"
              onClick={() => navigate('/booking')}
            >
              Join Now
              <span className="ml-2">→</span>
            </Button>
          </div>
          
          <div className="mt-16 flex flex-wrap justify-center gap-x-12 gap-y-6">
            <div className="flex flex-col items-center">
              <p className="text-4xl font-bold hero-text">1,200+</p>
              <p className="text-warm-white/70">Students Taught</p>
            </div>
            
            <div className="flex flex-col items-center">
              <p className="text-4xl font-bold hero-text">18+</p>
              <p className="text-warm-white/70">Dance Styles</p>
            </div>
            
            <div className="flex flex-col items-center">
              <p className="text-4xl font-bold hero-text">24</p>
              <p className="text-warm-white/70">Expert Instructors</p>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes float-0 {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(20px, -30px); }
          }
          
          @keyframes float-1 {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(-20px, -20px); }
          }
          
          @keyframes float-2 {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(30px, 30px); }
          }
          
          @keyframes float-3 {
            0%, 100% { transform: translate(0, 0); }
            50% { transform: translate(-30px, 30px); }
          }
        `}
      </style>
    </section>
  );
};

export default CallToActionSection;
