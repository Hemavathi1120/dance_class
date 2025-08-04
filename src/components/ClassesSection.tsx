import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import danceClassesImage from "@/assets/dance-classes.jpg";
import { useNavigate } from "react-router-dom";

const ClassesSection = () => {
  const navigate = useNavigate();
  const danceStyles = [
    {
      name: "Ballet",
      description: "Classical elegance and grace, building strength and poise through traditional techniques.",
      levels: ["Beginner", "Intermediate", "Advanced"],
      price: "$120/month"
    },
    {
      name: "Contemporary",
      description: "Expressive movement combining ballet, jazz, and modern dance elements.",
      levels: ["Beginner", "Intermediate"],
      price: "$110/month"
    },
    {
      name: "Hip-Hop",
      description: "Urban dance styles with high energy and creative choreography.",
      levels: ["All Levels"],
      price: "$100/month"
    },
    {
      name: "Jazz",
      description: "Dynamic and fun with sharp movements and theatrical expression.",
      levels: ["Beginner", "Advanced"],
      price: "$110/month"
    }
  ];

  return (
    <section className="py-20 px-6 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light text-deep-charcoal mb-4">
            Our <span className="hero-text font-bold">Classes</span>
          </h2>
          <p className="text-xl text-soft-gray max-w-2xl mx-auto">
            Choose from our diverse range of dance styles, each designed to inspire and challenge dancers at every level.
          </p>
        </div>

        {/* Featured Image */}
        <div className="mb-16 relative">
          <img 
            src={danceClassesImage} 
            alt="Dance classes in session" 
            className="w-full h-96 object-cover rounded-lg luxury-shadow"
          />
          <div className="absolute inset-0 bg-gradient-primary/30 rounded-lg"></div>
        </div>

        {/* Classes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {danceStyles.map((style, index) => (
            <Card key={index} className="group hover:luxury-shadow smooth-transition border-0 bg-background/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-deep-charcoal mb-4 group-hover:hero-text smooth-transition">
                  {style.name}
                </h3>
                
                <p className="text-soft-gray mb-6 leading-relaxed">
                  {style.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-deep-charcoal mb-2">Levels:</h4>
                  <div className="flex flex-wrap gap-2">
                    {style.levels.map((level, levelIndex) => (
                      <span 
                        key={levelIndex}
                        className="px-3 py-1 text-sm bg-accent/20 text-accent rounded-full"
                      >
                        {level}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold hero-text">{style.price}</span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="group-hover:text-accent smooth-transition"
                    onClick={() => navigate(`/booking?classType=${encodeURIComponent(style.name)}`)}
                  >
                    Book Class
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button 
            variant="luxury" 
            size="lg" 
            className="text-lg px-10 py-4"
            onClick={() => navigate('/booking')}
          >
            Book Your Class Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ClassesSection;