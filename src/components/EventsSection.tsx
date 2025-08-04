import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";

// In a real app, this would be a Firestore type
interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  image: string;
  category: "Workshop" | "Performance" | "Competition" | "Special";
  featured: boolean;
}

const EventsSection = () => {
  const navigate = useNavigate();
  const [visibleEvents, setVisibleEvents] = useState(3);

  // In a real app, this would be fetched from Firestore
  const events: Event[] = [
    {
      id: "summer-showcase",
      title: "Summer Dance Showcase",
      description: "Join us for our annual summer showcase featuring performances from students of all levels.",
      date: new Date("2025-08-15"),
      time: "7:00 PM - 9:30 PM",
      location: "Grand Theater, 123 Main St",
      image: "/src/assets/hero-dance.jpg",
      category: "Performance",
      featured: true
    },
    {
      id: "hip-hop-workshop",
      title: "Hip-Hop Masterclass",
      description: "Special guest instructor from New York teaching advanced hip-hop techniques.",
      date: new Date("2025-08-10"),
      time: "2:00 PM - 5:00 PM",
      location: "Studio A, Rhythm Refined Dance Academy",
      image: "/src/assets/instructor-2.jpg",
      category: "Workshop",
      featured: true
    },
    {
      id: "ballet-intensive",
      title: "Ballet Intensive Weekend",
      description: "Two-day intensive ballet training for intermediate and advanced students.",
      date: new Date("2025-08-22"),
      time: "10:00 AM - 4:00 PM",
      location: "Main Studio, Rhythm Refined Dance Academy",
      image: "/src/assets/instructor-1.jpg",
      category: "Workshop",
      featured: false
    },
    {
      id: "dance-competition",
      title: "Regional Dance Competition",
      description: "Our academy teams compete in the regional dance championship.",
      date: new Date("2025-09-05"),
      time: "All Day Event",
      location: "City Convention Center",
      image: "/src/assets/dance-classes.jpg",
      category: "Competition",
      featured: true
    },
    {
      id: "open-house",
      title: "Studio Open House",
      description: "Tour our facilities, meet our instructors, and enjoy free mini-classes.",
      date: new Date("2025-08-30"),
      time: "12:00 PM - 4:00 PM",
      location: "Rhythm Refined Dance Academy",
      image: "/src/assets/hero-dance.jpg",
      category: "Special",
      featured: false
    }
  ];

  // Sort events by date
  const sortedEvents = [...events].sort((a, b) => a.date.getTime() - b.date.getTime());
  
  // Get upcoming events (featured first, then by date)
  const upcomingEvents = sortedEvents
    .filter(event => event.date >= new Date())
    .sort((a, b) => {
      // Sort by featured status first, then by date
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return a.date.getTime() - b.date.getTime();
    })
    .slice(0, visibleEvents);

  const getCategoryColor = (category: Event["category"]) => {
    switch (category) {
      case "Workshop": return "bg-blue-500/90 text-white";
      case "Performance": return "bg-purple-500/90 text-white";
      case "Competition": return "bg-red-500/90 text-white";
      case "Special": return "bg-amber-500/90 text-white";
      default: return "bg-accent/90 text-accent-foreground";
    }
  };

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-wider text-accent mb-2">Upcoming Events</h2>
          <h3 className="text-4xl md:text-5xl font-light text-deep-charcoal mb-4">
            Don't Miss Our <span className="hero-text font-bold">Next Events</span>
          </h3>
          <p className="text-xl text-soft-gray max-w-2xl mx-auto">
            From performances to workshops, join us for our exciting upcoming events.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event, index) => (
            <Card
              key={event.id}
              className="border-0 bg-background/80 backdrop-blur-sm hover:luxury-shadow smooth-transition group overflow-hidden"
              style={{
                opacity: 0,
                animation: `fadeInUp 0.6s ease-out forwards ${index * 0.2}s`
              }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/70 to-transparent"></div>
                
                <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                  <Badge className={getCategoryColor(event.category)}>
                    {event.category}
                  </Badge>
                  
                  {event.featured && (
                    <Badge variant="outline" className="bg-accent text-accent-foreground border-accent">
                      Featured
                    </Badge>
                  )}
                </div>
                
                <div className="absolute top-4 left-4 bg-warm-white/90 text-deep-charcoal p-2 rounded-md text-center min-w-[60px]">
                  <div className="text-xl font-bold">{format(event.date, "dd")}</div>
                  <div className="text-xs uppercase font-medium">{format(event.date, "MMM")}</div>
                </div>
              </div>

              <CardContent className="p-6">
                <h4 className="text-xl font-semibold text-deep-charcoal mb-3 group-hover:hero-text transition-colors">
                  {event.title}
                </h4>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-soft-gray text-sm">
                    <Calendar className="h-4 w-4 mr-2 text-accent" />
                    <span>{format(event.date, "EEEE, MMMM d, yyyy")}</span>
                  </div>
                  
                  <div className="flex items-center text-soft-gray text-sm">
                    <Clock className="h-4 w-4 mr-2 text-accent" />
                    <span>{event.time}</span>
                  </div>
                  
                  <div className="flex items-start text-soft-gray text-sm">
                    <MapPin className="h-4 w-4 mr-2 text-accent shrink-0 mt-0.5" />
                    <span>{event.location}</span>
                  </div>
                </div>
                
                {/* Description - Only visible on hover */}
                <div className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-300 mb-4">
                  <p className="text-soft-gray text-sm line-clamp-2">
                    {event.description}
                  </p>
                </div>
                
                <div className="pt-3 mt-1 border-t border-border/30">
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between text-accent p-0 h-auto"
                    onClick={() => navigate(`/events/${event.id}`)}
                  >
                    View Event Details
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Show more button */}
        {visibleEvents < events.length && (
          <div className="text-center mt-10">
            <Button
              variant="outline"
              onClick={() => setVisibleEvents(prev => Math.min(prev + 3, events.length))}
              className="text-deep-charcoal border-accent hover:bg-accent/10"
            >
              Show More Events
            </Button>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-16">
          <Button 
            variant="luxury" 
            size="lg" 
            className="text-lg px-12 py-6 shadow-lg"
            onClick={() => navigate('/events')}
          >
            View Full Calendar
          </Button>
        </div>
      </div>

      {/* Add CSS for stagger animation */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default EventsSection;
