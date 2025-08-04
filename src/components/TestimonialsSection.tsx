import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

// In a real app, this would be a Firestore type
interface Testimonial {
  id: string;
  name: string;
  role: string;
  image?: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"right" | "left" | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // In a real app, this would be fetched from Firestore
  const testimonials: Testimonial[] = [
    {
      id: "t1",
      name: "Sarah Johnson",
      role: "Ballet Student",
      image: undefined, // No image provided
      text: "Taking classes at Rhythm Refined has transformed my technique. The instructors are attentive and provide personalized feedback that has helped me grow tremendously as a dancer.",
      rating: 5
    },
    {
      id: "t2",
      name: "Michael Chen",
      role: "Parent",
      image: "/src/assets/instructor-2.jpg",
      text: "My daughter has been attending classes for two years now, and the growth in her confidence has been remarkable. The supportive environment and professional teaching have made a huge difference.",
      rating: 5
    },
    {
      id: "t3",
      name: "Jessica Williams",
      role: "Contemporary Dancer",
      image: "/src/assets/instructor-1.jpg",
      text: "The contemporary program is exceptional. The blend of technical training and creative expression has helped me develop my own unique style while mastering the fundamentals.",
      rating: 4
    },
    {
      id: "t4",
      name: "David Rodriguez",
      role: "Hip-Hop Enthusiast",
      image: undefined,
      text: "I started as a complete beginner with two left feet, but the instructors were so patient and encouraging. Now I'm performing with the advanced group! Can't recommend enough.",
      rating: 5
    }
  ];

  // Auto advance testimonial
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isAnimating) {
        nextTestimonial();
      }
    }, 5000);
    
    return () => clearTimeout(timer);
  }, [currentIndex, isAnimating]);

  const nextTestimonial = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setDirection("right");
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
      
      setTimeout(() => {
        setIsAnimating(false);
      }, 500);
    }, 300);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setDirection("left");
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
      
      setTimeout(() => {
        setIsAnimating(false);
      }, 500);
    }, 300);
  };

  const renderStars = (rating: number) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          className={`h-4 w-4 ${i < rating ? "text-accent" : "text-gray-300"}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
          />
        </svg>
      ));
  };

  return (
    <section className="py-24 px-6 bg-warm-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-accent"></div>
        <div className="absolute right-10 bottom-10 w-60 h-60 rounded-full bg-accent"></div>
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent opacity-30 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-wider text-accent mb-2">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-light text-deep-charcoal mb-4">
            What Our <span className="hero-text font-bold">Students Say</span>
          </h3>
          <p className="text-xl text-soft-gray max-w-2xl mx-auto">
            Hear from the dancers who've experienced the transformative power of our classes.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-[400px] md:min-h-[300px]">
            <Card 
              className={`absolute inset-0 w-full border-0 bg-background/80 backdrop-blur-sm luxury-shadow smooth-transition 
              ${isAnimating 
                ? direction === 'right' 
                  ? 'animate-slide-out-left' 
                  : 'animate-slide-out-right' 
                : 'animate-fade-in'}`}
            >
              <CardContent className="p-8 md:p-12 h-full flex flex-col justify-center">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 text-accent">
                    <Quote size={48} />
                  </div>

                  <p className="text-lg md:text-xl text-deep-charcoal leading-relaxed mb-8 italic">
                    "{testimonials[currentIndex].text}"
                  </p>

                  <div className="flex items-center mb-2">
                    {renderStars(testimonials[currentIndex].rating)}
                  </div>

                  <div className="flex items-center">
                    <Avatar className="h-12 w-12 border-2 border-accent">
                      <AvatarImage src={testimonials[currentIndex].image} />
                      <AvatarFallback className="bg-accent text-accent-foreground">
                        {testimonials[currentIndex].name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="ml-4 text-left">
                      <p className="font-bold text-deep-charcoal">{testimonials[currentIndex].name}</p>
                      <p className="text-soft-gray text-sm">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              disabled={isAnimating}
              className="rounded-full border-accent hover:bg-accent/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <div className="flex items-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isAnimating && index !== currentIndex) {
                      setDirection(index > currentIndex ? "right" : "left");
                      setIsAnimating(true);
                      
                      setTimeout(() => {
                        setCurrentIndex(index);
                        
                        setTimeout(() => {
                          setIsAnimating(false);
                        }, 500);
                      }, 300);
                    }
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentIndex === index
                      ? "bg-accent w-6"
                      : "bg-accent/30"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              disabled={isAnimating}
              className="rounded-full border-accent hover:bg-accent/10"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes slide-out-left {
            0% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(-50px); opacity: 0; }
          }
          
          @keyframes slide-out-right {
            0% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(50px); opacity: 0; }
          }
          
          @keyframes fade-in {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          
          .animate-slide-out-left {
            animation: slide-out-left 0.3s forwards;
          }
          
          .animate-slide-out-right {
            animation: slide-out-right 0.3s forwards;
          }
          
          .animate-fade-in {
            animation: fade-in 0.5s forwards;
          }
        `}
      </style>
    </section>
  );
};

export default TestimonialsSection;
