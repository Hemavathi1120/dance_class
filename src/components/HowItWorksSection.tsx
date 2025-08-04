import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Book, Award, Calendar, ArrowRight } from "lucide-react";

interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: number;
}

const HowItWorksSection = () => {
  const navigate = useNavigate();

  // Animation for elements on scroll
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

    const elements = document.querySelectorAll(".step-animate");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const steps: Step[] = [
    {
      id: 1,
      title: "Book Your Class",
      description: "Choose your preferred dance style, select a suitable time, and book your class online or through our reception.",
      icon: <Calendar className="h-12 w-12" />,
      delay: 0
    },
    {
      id: 2,
      title: "Learn from Experts",
      description: "Join our world-class instructors who will guide you through proper techniques, movements, and expression.",
      icon: <Book className="h-12 w-12" />,
      delay: 0.2
    },
    {
      id: 3,
      title: "Perform & Grow",
      description: "Practice your skills, participate in performances, and watch yourself transform into a confident dancer.",
      icon: <Award className="h-12 w-12" />,
      delay: 0.4
    }
  ];

  return (
    <section className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/5"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-accent/5"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-sm uppercase tracking-wider text-accent mb-2">How It Works</h2>
          <h3 className="text-4xl md:text-5xl font-light text-deep-charcoal mb-4">
            Your Dance <span className="hero-text font-bold">Journey</span>
          </h3>
          <p className="text-xl text-soft-gray max-w-2xl mx-auto">
            Follow these simple steps to begin your dance journey with us and unlock your full potential.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step) => (
            <div 
              key={step.id} 
              className="step-animate opacity-0 flex flex-col items-center text-center"
              style={{
                transitionDelay: `${step.delay}s`,
                transitionProperty: 'opacity, transform',
                transitionDuration: '0.6s'
              }}
            >
              {/* Number Badge with connecting line */}
              <div className="relative mb-6">
                <div className="absolute top-1/2 transform -translate-y-1/2 left-12 w-full h-0.5 bg-accent/20 hidden md:block"></div>
                <div className="relative z-10 bg-background p-2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-foreground flex items-center justify-center text-warm-white">
                    {step.icon}
                  </div>
                </div>
              </div>

              <div className="bg-background/80 backdrop-blur-sm p-8 rounded-lg border border-accent/10 luxury-shadow h-full">
                <h4 className="text-xl font-semibold text-deep-charcoal mb-3">
                  {step.title}
                </h4>
                
                <p className="text-soft-gray mb-6">
                  {step.description}
                </p>
                
                <div className="mt-auto pt-4">
                  <div className="flex items-center justify-center text-accent">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    <span>Step {step.id}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Visual connector */}
        <div className="hidden md:flex justify-center mt-16 mb-8">
          <div className="w-full max-w-4xl h-0.5 bg-accent/20 relative">
            <div className="absolute -top-1.5 left-0 w-3 h-3 rounded-full bg-accent"></div>
            <div className="absolute -top-1.5 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-accent"></div>
            <div className="absolute -top-1.5 right-0 w-3 h-3 rounded-full bg-accent"></div>
          </div>
        </div>

        {/* CTA */}
        <div className="step-animate opacity-0 text-center mt-16 p-12 rounded-xl bg-gradient-to-r from-accent/10 to-accent/20 backdrop-blur-sm">
          <h4 className="text-2xl font-semibold text-deep-charcoal mb-4">
            Ready to Begin Your Dance Journey?
          </h4>
          
          <p className="text-soft-gray mb-8 max-w-2xl mx-auto">
            Join our community of passionate dancers and discover the joy of movement with professional guidance.
          </p>
          
          <Button 
            variant="luxury" 
            size="lg" 
            className="text-lg px-12 py-6"
            onClick={() => navigate('/booking')}
          >
            Book Your First Class
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      <style>
        {`
          .animate-fade-in {
            opacity: 1;
            transform: translateY(0);
          }
          
          .step-animate {
            transform: translateY(20px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
          }
        `}
      </style>
    </section>
  );
};

export default HowItWorksSection;
