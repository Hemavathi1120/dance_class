import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import instructor1 from "@/assets/instructor-1.jpg";
import instructor2 from "@/assets/instructor-2.jpg";

const InstructorsSection = () => {
  const instructors = [
    {
      name: "Elena Rodriguez",
      specialty: "Ballet & Contemporary",
      image: instructor1,
      bio: "Former principal dancer with 15+ years of international experience. Elena brings classical precision and contemporary innovation to every class.",
      credentials: ["Bolshoi Academy Graduate", "Royal Ballet Certified", "ABT Alumni"]
    },
    {
      name: "Marcus Chen",
      specialty: "Hip-Hop & Jazz",
      image: instructor2,
      bio: "Award-winning choreographer and performer who has worked with top recording artists. Marcus specializes in urban styles and creative expression.",
      credentials: ["MTV Award Winner", "So You Think You Can Dance", "Urban Dance Master"]
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-primary">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light text-warm-white mb-4">
            Meet Your <span className="hero-text font-bold">Instructors</span>
          </h2>
          <p className="text-xl text-warm-white/80 max-w-2xl mx-auto">
            Learn from world-class artists who are passionate about sharing their expertise and inspiring the next generation of dancers.
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {instructors.map((instructor, index) => (
            <Card key={index} className="group overflow-hidden border-0 bg-warm-white/10 backdrop-blur-md hover:luxury-shadow smooth-transition">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2">
                  <img 
                    src={instructor.image} 
                    alt={instructor.name}
                    className="w-full h-64 md:h-full object-cover group-hover:scale-105 smooth-transition"
                  />
                </div>
                
                <CardContent className="md:w-1/2 p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-warm-white mb-2">
                    {instructor.name}
                  </h3>
                  
                  <p className="hero-text text-lg font-semibold mb-4">
                    {instructor.specialty}
                  </p>
                  
                  <p className="text-warm-white/90 mb-6 leading-relaxed">
                    {instructor.bio}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-warm-white mb-3">Credentials:</h4>
                    <div className="space-y-2">
                      {instructor.credentials.map((credential, credIndex) => (
                        <div key={credIndex} className="flex items-center text-warm-white/80">
                          <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                          {credential}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="elegantOutline" size="sm" className="self-start">
                    View Profile
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* Join Team CTA */}
        <div className="text-center mt-16 p-8 bg-warm-white/5 rounded-lg backdrop-blur-sm">
          <h3 className="text-2xl font-semibold text-warm-white mb-4">
            Interested in Teaching?
          </h3>
          <p className="text-warm-white/80 mb-6">
            We're always looking for passionate instructors to join our team.
          </p>
          <Button variant="luxury" size="lg">
            Apply to Teach
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InstructorsSection;