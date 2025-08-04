import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Play, Image as ImageIcon, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

// In a real app, this would be a Firestore type
interface GalleryItem {
  id: string;
  title: string;
  type: "image" | "video";
  url: string;
  thumbnailUrl: string;
  category: string;
  featured: boolean;
  date: Date;
}

const GalleryPreviewSection = () => {
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // In a real app, this would be fetched from Firestore
  const galleryItems: GalleryItem[] = [
    {
      id: "g1",
      title: "Summer Showcase Performance",
      type: "image",
      url: "/src/assets/dance-classes.jpg",
      thumbnailUrl: "/src/assets/dance-classes.jpg",
      category: "Performance",
      featured: true,
      date: new Date("2025-07-15")
    },
    {
      id: "g2",
      title: "Ballet Class in Session",
      type: "image",
      url: "/src/assets/instructor-1.jpg",
      thumbnailUrl: "/src/assets/instructor-1.jpg",
      category: "Classes",
      featured: false,
      date: new Date("2025-07-10")
    },
    {
      id: "g3",
      title: "Hip-Hop Workshop",
      type: "image",
      url: "/src/assets/instructor-2.jpg",
      thumbnailUrl: "/src/assets/instructor-2.jpg",
      category: "Workshop",
      featured: true,
      date: new Date("2025-06-28")
    },
    {
      id: "g4",
      title: "Contemporary Performance",
      type: "video",
      url: "https://res.cloudinary.com/demo/video/upload/v1689349462/contemporary-dance.mp4",
      thumbnailUrl: "/src/assets/hero-dance.jpg",
      category: "Performance",
      featured: true,
      date: new Date("2025-06-15")
    },
    {
      id: "g5",
      title: "Student Rehearsal",
      type: "image",
      url: "/src/assets/dance-classes.jpg",
      thumbnailUrl: "/src/assets/dance-classes.jpg",
      category: "Behind the Scenes",
      featured: false,
      date: new Date("2025-07-05")
    },
    {
      id: "g6",
      title: "Jazz Dance Routine",
      type: "image",
      url: "/src/assets/hero-dance.jpg",
      thumbnailUrl: "/src/assets/hero-dance.jpg",
      category: "Classes",
      featured: false,
      date: new Date("2025-06-22")
    },
    {
      id: "g7",
      title: "Studio Tour",
      type: "video",
      url: "https://res.cloudinary.com/demo/video/upload/v1689349462/studio-tour.mp4",
      thumbnailUrl: "/src/assets/instructor-2.jpg",
      category: "Behind the Scenes",
      featured: true,
      date: new Date("2025-06-10")
    }
  ];

  // Display featured items first, then sort by date
  const sortedItems = [...galleryItems]
    .sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return b.date.getTime() - a.date.getTime();
    });

  const openLightbox = (item: GalleryItem) => {
    setSelectedItem(item);
    setLightboxOpen(true);
  };

  return (
    <section className="py-24 px-6 bg-deep-charcoal">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-wider text-accent mb-2">Gallery</h2>
          <h3 className="text-4xl md:text-5xl font-light text-warm-white mb-4">
            Captured <span className="hero-text font-bold">Moments</span>
          </h3>
          <p className="text-xl text-warm-white/80 max-w-2xl mx-auto">
            Explore our collection of performances, classes, and special events.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {sortedItems.slice(0, 7).map((item, index) => {
            // Create a dynamic grid positioning for the masonry effect
            const spanClasses = index === 0 || index === 4 
              ? "md:col-span-2 md:row-span-2" 
              : "";
            
            return (
              <div 
                key={item.id} 
                className={`relative group overflow-hidden rounded-lg ${spanClasses}`}
                style={{ 
                  height: index === 0 || index === 4 ? '400px' : '250px',
                  cursor: 'pointer'
                }}
                onClick={() => openLightbox(item)}
              >
                <img 
                  src={item.thumbnailUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-deep-charcoal/20 group-hover:bg-deep-charcoal/60 transition-all duration-300 flex items-center justify-center">
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-accent/90 text-accent-foreground">
                      {item.category}
                    </Badge>
                    {item.featured && (
                      <Badge className="ml-2 bg-warm-white/90 text-deep-charcoal">
                        Featured
                      </Badge>
                    )}
                  </div>
                  
                  {/* Play icon for videos */}
                  {item.type === "video" && (
                    <div className="absolute top-4 right-4 bg-accent/90 text-accent-foreground p-2 rounded-full">
                      <Play className="h-4 w-4" />
                    </div>
                  )}
                  
                  {/* Content that appears on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center p-4">
                    <Button 
                      variant="elegantOutline"
                      size="lg"
                      className="bg-accent/90 text-accent-foreground hover:bg-accent border-accent"
                    >
                      {item.type === "image" ? (
                        <ImageIcon className="mr-2 h-4 w-4" />
                      ) : (
                        <Play className="mr-2 h-4 w-4" />
                      )}
                      View {item.type === "image" ? "Image" : "Video"}
                    </Button>
                    
                    <p className="text-warm-white mt-3 font-medium">{item.title}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button 
            variant="luxury" 
            size="lg" 
            className="text-lg px-12 py-6"
            onClick={() => navigate('/gallery')}
          >
            Explore Full Gallery
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl p-0 bg-deep-charcoal border-0 rounded-lg overflow-hidden">
          {selectedItem && (
            <div className="relative">
              <div className="p-4 absolute top-0 left-0 right-0 bg-gradient-to-b from-deep-charcoal/80 to-transparent z-10">
                <h4 className="text-lg font-medium text-warm-white">{selectedItem.title}</h4>
                <p className="text-sm text-warm-white/70">{selectedItem.category}</p>
              </div>
              
              {selectedItem.type === "image" ? (
                <img
                  src={selectedItem.url}
                  alt={selectedItem.title}
                  className="w-full object-contain max-h-[80vh]"
                />
              ) : (
                <video controls className="w-full max-h-[80vh]" autoPlay>
                  <source src={selectedItem.url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default GalleryPreviewSection;
