import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

// In a real app, this would be a Firestore type
interface Course {
  id: string;
  name: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  price: string;
  duration: string;
  image: string;
  instructor: string;
}

const CourseHighlightsSection = () => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // In a real app, this would be fetched from Firestore
  const courses: Course[] = [
    {
      id: "ballet-101",
      name: "Ballet Fundamentals",
      description: "Classical elegance and grace, building strength and poise through traditional techniques.",
      level: "Beginner",
      price: "$120/month",
      duration: "60 minutes",
      image: "/src/assets/dance-classes.jpg",
      instructor: "Elena Rodriguez"
    },
    {
      id: "contemporary-flow",
      name: "Contemporary Flow",
      description: "Expressive movement combining ballet, jazz, and modern dance elements for creative expression.",
      level: "Intermediate",
      price: "$110/month",
      duration: "75 minutes",
      image: "/src/assets/instructor-1.jpg",
      instructor: "Marcus Chen"
    },
    {
      id: "hip-hop-groove",
      name: "Hip-Hop Groove",
      description: "Urban dance styles with high energy and creative choreography for all skill levels.",
      level: "All Levels",
      price: "$100/month",
      duration: "60 minutes",
      image: "/src/assets/hero-dance.jpg",
      instructor: "Elena Rodriguez"
    },
    {
      id: "jazz-dynamics",
      name: "Jazz Dynamics",
      description: "Dynamic and fun with sharp movements and theatrical expression for advanced dancers.",
      level: "Advanced",
      price: "$110/month",
      duration: "75 minutes",
      image: "/src/assets/instructor-2.jpg",
      instructor: "Marcus Chen"
    },
    {
      id: "latin-rhythm",
      name: "Latin Rhythm",
      description: "Passionate and energetic Latin dance styles including Salsa, Bachata and Merengue.",
      level: "Beginner",
      price: "$115/month",
      duration: "60 minutes",
      image: "/src/assets/dance-classes.jpg",
      instructor: "Elena Rodriguez"
    }
  ];

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10); // 10px buffer
  };

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
      // Initial check
      handleScroll();
    }
    
    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const scrollAmount = container.clientWidth * 0.8; // 80% of container width
    
    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 px-6 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-sm uppercase tracking-wider text-accent mb-2">Course Highlights</h2>
          <h3 className="text-4xl md:text-5xl font-light text-deep-charcoal mb-4">
            Discover Your <span className="hero-text font-bold">Dance Style</span>
          </h3>
          <p className="text-xl text-soft-gray max-w-2xl mx-auto">
            Explore our range of classes designed for every skill level, from beginner to advanced dancers.
          </p>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-end gap-2 mb-6">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={!canScrollLeft ? "opacity-50 cursor-not-allowed" : ""}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={!canScrollRight ? "opacity-50 cursor-not-allowed" : ""}
          >
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Courses Horizontal Scroll */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 pb-6 hide-scrollbar snap-x snap-mandatory"
          >
            {courses.map((course) => (
              <Card
                key={course.id}
                className="min-w-[300px] md:min-w-[400px] flex-shrink-0 border-0 bg-background/80 backdrop-blur-sm hover:luxury-shadow smooth-transition group snap-start"
              >
                <div className="relative overflow-hidden h-56 rounded-t-md">
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <Badge className="absolute top-4 right-4 bg-accent/90 text-accent-foreground">
                    {course.level}
                  </Badge>
                </div>

                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-semibold text-deep-charcoal group-hover:hero-text transition-colors">
                      {course.name}
                    </h4>
                    <span className="text-lg font-bold hero-text">{course.price}</span>
                  </div>

                  <p className="text-soft-gray mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  <div className="flex justify-between items-center">
                    <div className="text-sm text-soft-gray">
                      <span className="text-accent font-medium">{course.duration}</span> | Instructor: {course.instructor}
                    </div>
                  </div>

                  {/* Hidden details that appear on hover */}
                  <div className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-300 pt-4 mt-3 border-t border-border/50">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-between text-accent"
                      onClick={() => navigate(`/booking?classType=${encodeURIComponent(course.name)}`)}
                    >
                      View Details
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Button 
            variant="luxury" 
            size="lg" 
            className="text-lg px-12 py-6 shadow-lg"
            onClick={() => navigate('/classes')}
          >
            View All Classes
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CourseHighlightsSection;
