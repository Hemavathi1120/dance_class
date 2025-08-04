import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, PlayCircle, Instagram, Linkedin } from "lucide-react";
import { useNavigate } from "react-router-dom";

// In a real app, this would be a Firestore type
interface Instructor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  credentials: string[];
  videoUrl?: string;
  socialMedia: {
    instagram?: string;
    linkedin?: string;
  };
}

const InstructorSpotlightSection = () => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);

  // In a real app, this would be fetched from Firestore
  const instructors: Instructor[] = [
    {
      id: "elena-rodriguez",
      name: "Elena Rodriguez",
      specialty: "Ballet & Contemporary",
      bio: "Former principal dancer with 15+ years of international experience. Elena brings classical precision and contemporary innovation to every class.",
      image: "/src/assets/instructor-1.jpg",
      credentials: ["Bolshoi Academy Graduate", "Royal Ballet Certified", "ABT Alumni"],
      videoUrl: "https://res.cloudinary.com/demo/video/upload/v1689349462/ballet-demo.mp4",
      socialMedia: {
        instagram: "https://instagram.com",
        linkedin: "https://linkedin.com"
      }
    },
    {
      id: "marcus-chen",
      name: "Marcus Chen",
      specialty: "Hip-Hop & Jazz",
      bio: "Award-winning choreographer and performer who has worked with top recording artists. Marcus specializes in urban styles and creative expression.",
      image: "/src/assets/instructor-2.jpg",
      credentials: ["MTV Award Winner", "So You Think You Can Dance", "Urban Dance Master"],
      videoUrl: "https://res.cloudinary.com/demo/video/upload/v1689349462/hip-hop-demo.mp4",
      socialMedia: {
        instagram: "https://instagram.com"
      }
    },
    {
      id: "sophie-williams",
      name: "Sophie Williams",
      specialty: "Latin & Ballroom",
      bio: "International champion with a passion for teaching Latin and ballroom techniques to dancers of all levels.",
      image: "/src/assets/dance-classes.jpg",
      credentials: ["World Latin Dance Championship Finalist", "International Dance Teacher Association"],
      socialMedia: {
        instagram: "https://instagram.com",
        linkedin: "https://linkedin.com"
      }
    },
    {
      id: "james-martinez",
      name: "James Martinez",
      specialty: "Contemporary & Modern",
      bio: "Renowned choreographer focused on expressive movement and storytelling through contemporary dance techniques.",
      image: "/src/assets/hero-dance.jpg",
      credentials: ["MFA in Dance", "Martha Graham Dance Company"],
      videoUrl: "https://res.cloudinary.com/demo/video/upload/v1689349462/contemporary-demo.mp4",
      socialMedia: {
        linkedin: "https://linkedin.com"
      }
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
    const scrollAmount = container.clientWidth * 0.7; // 70% of container width
    
    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 px-6 bg-gradient-primary">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-sm uppercase tracking-wider text-accent mb-2">Instructor Spotlight</h2>
          <h3 className="text-4xl md:text-5xl font-light text-warm-white mb-4">
            Learn from <span className="hero-text font-bold">Experts</span>
          </h3>
          <p className="text-xl text-warm-white/80 max-w-2xl mx-auto">
            Our instructors bring decades of professional experience to provide world-class dance education.
          </p>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-end gap-2 mb-8">
          <Button
            variant="elegantOutline"
            size="icon"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={!canScrollLeft ? "opacity-50 cursor-not-allowed" : ""}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="elegantOutline"
            size="icon"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={!canScrollRight ? "opacity-50 cursor-not-allowed" : ""}
          >
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Instructors Horizontal Scroll */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-8 pb-8 hide-scrollbar snap-x"
          >
            {instructors.map((instructor) => (
              <Card
                key={instructor.id}
                className="min-w-[300px] md:min-w-[350px] border-0 bg-warm-white/5 backdrop-blur-sm rounded-lg hover:luxury-shadow smooth-transition group flex-shrink-0 snap-start"
              >
                <div className="relative overflow-hidden h-64 rounded-t-lg">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-deep-charcoal/20 group-hover:bg-deep-charcoal/0 transition-all duration-300"></div>
                  
                  {instructor.videoUrl && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/90 text-accent-foreground opacity-0 group-hover:opacity-100 transition-all duration-300"
                          onClick={() => setSelectedInstructor(instructor)}
                        >
                          <PlayCircle className="h-8 w-8" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl p-0 bg-transparent border-0">
                        {selectedInstructor?.videoUrl && (
                          <video controls className="w-full rounded-lg">
                            <source src={selectedInstructor.videoUrl} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                        )}
                      </DialogContent>
                    </Dialog>
                  )}
                  
                  <Badge className="absolute top-4 right-4 bg-accent/90 text-accent-foreground">
                    {instructor.specialty}
                  </Badge>
                </div>

                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold text-warm-white mb-1 group-hover:hero-text transition-colors">
                    {instructor.name}
                  </h4>
                  
                  <div className="h-24 overflow-hidden relative">
                    <p className="text-warm-white/70 text-sm mb-4 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                      {instructor.bio}
                    </p>
                    
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#1c1917]/80 to-transparent group-hover:opacity-0 transition-opacity"></div>
                  </div>
                  
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex space-x-2">
                      {instructor.socialMedia.instagram && (
                        <a href={instructor.socialMedia.instagram} target="_blank" rel="noopener noreferrer">
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-accent/20 hover:text-accent">
                            <Instagram className="h-4 w-4" />
                          </Button>
                        </a>
                      )}
                      {instructor.socialMedia.linkedin && (
                        <a href={instructor.socialMedia.linkedin} target="_blank" rel="noopener noreferrer">
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-accent/20 hover:text-accent">
                            <Linkedin className="h-4 w-4" />
                          </Button>
                        </a>
                      )}
                    </div>
                    
                    <Button 
                      variant="elegantOutline"
                      size="sm"
                      onClick={() => navigate(`/instructors#${instructor.id}`)}
                    >
                      View Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button 
            variant="luxury" 
            size="lg" 
            className="text-lg px-12 py-6"
            onClick={() => navigate('/instructors')}
          >
            Meet All Instructors
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InstructorSpotlightSection;
