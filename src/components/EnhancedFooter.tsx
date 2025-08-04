import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const EnhancedFooter = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // In a real app, this would send data to Firebase
  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Subscription Successful!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
      setIsSubmitting(false);
    }, 1000);
    
    // In a real app, you'd use Firebase here:
    // try {
    //   await addDoc(collection(db, "newsletters"), {
    //     email,
    //     createdAt: Timestamp.now()
    //   });
    //   
    //   toast({
    //     title: "Subscription Successful!",
    //     description: "Thank you for subscribing to our newsletter.",
    //   });
    //   setEmail("");
    // } catch (error) {
    //   toast({
    //     title: "Error",
    //     description: "Failed to subscribe. Please try again.",
    //     variant: "destructive"
    //   });
    //   console.error(error);
    // } finally {
    //   setIsSubmitting(false);
    // }
  };

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Classes", href: "/classes" },
    { name: "Instructors", href: "/instructors" },
    { name: "Gallery", href: "/gallery" },
    { name: "Events", href: "/events" },
    { name: "Contact", href: "/contact" }
  ];

  const programs = [
    { name: "Ballet", href: "/classes?filter=ballet" },
    { name: "Contemporary", href: "/classes?filter=contemporary" },
    { name: "Hip-Hop", href: "/classes?filter=hiphop" },
    { name: "Jazz", href: "/classes?filter=jazz" },
    { name: "Latin", href: "/classes?filter=latin" },
    { name: "Private Lessons", href: "/classes?filter=private" }
  ];

  const policies = [
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Refund Policy", href: "/refund-policy" }
  ];

  const socialLinks = [
    { name: "Instagram", icon: <Instagram className="h-4 w-4" />, href: "https://instagram.com" },
    { name: "Facebook", icon: <Facebook className="h-4 w-4" />, href: "https://facebook.com" },
    { name: "YouTube", icon: <Youtube className="h-4 w-4" />, href: "https://youtube.com" },
    { name: "Twitter", icon: <Twitter className="h-4 w-4" />, href: "https://twitter.com" }
  ];

  return (
    <footer className="bg-gradient-primary py-20 px-6 relative overflow-hidden">
      {/* Light diagonal pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{ 
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: "24px 24px"
      }}></div>

      <div className="max-w-7xl mx-auto relative">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & About */}
          <div>
            <Link to="/" className="inline-block mb-6 group">
              <div className="text-3xl font-bold">
                <span className="text-warm-white group-hover:text-accent smooth-transition">Luxury</span>
                <span className="hero-text">Dance</span>
              </div>
            </Link>

            <p className="text-warm-white/70 leading-relaxed mb-6">
              Where artistry meets excellence. Join our world-class dance community and discover your potential.
            </p>

            <div className="space-y-3">
              <div className="flex items-start text-warm-white/70 hover:text-warm-white smooth-transition">
                <MapPin className="w-5 h-5 mr-3 text-accent shrink-0 mt-0.5" />
                <div>123 Dance Avenue<br />Arts District, NY 10001</div>
              </div>

              <div className="flex items-center text-warm-white/70 hover:text-warm-white smooth-transition">
                <Phone className="w-5 h-5 mr-3 text-accent" />
                <a href="tel:+15551237890">(555) 123-7890</a>
              </div>

              <div className="flex items-center text-warm-white/70 hover:text-warm-white smooth-transition">
                <Mail className="w-5 h-5 mr-3 text-accent" />
                <a href="mailto:info@luxurydance.com">info@luxurydance.com</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-warm-white mb-6 relative pl-3 border-l-2 border-accent">
              Quick Links
            </h4>
            
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href} 
                    className="text-warm-white/70 hover:text-accent smooth-transition flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-accent/50 rounded-full mr-2.5 transition-all group-hover:w-2 group-hover:h-2"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-xl font-bold text-warm-white mb-6 relative pl-3 border-l-2 border-accent">
              Programs
            </h4>
            
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program.name}>
                  <Link 
                    to={program.href} 
                    className="text-warm-white/70 hover:text-accent smooth-transition flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-accent/50 rounded-full mr-2.5"></span>
                    {program.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="mt-8">
              <h4 className="text-xl font-bold text-warm-white mb-4 relative pl-3 border-l-2 border-accent">
                Policies
              </h4>
              
              <ul className="space-y-2">
                {policies.map((policy) => (
                  <li key={policy.name}>
                    <Link 
                      to={policy.href} 
                      className="text-warm-white/70 hover:text-accent smooth-transition text-sm flex items-center"
                    >
                      <span className="w-1 h-1 bg-accent/50 rounded-full mr-2"></span>
                      {policy.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-bold text-warm-white mb-6 relative pl-3 border-l-2 border-accent">
              Subscribe
            </h4>
            
            <p className="text-warm-white/70 mb-4">
              Join our newsletter to receive updates on classes, events, and special offers.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-warm-white/10 border-warm-white/20 text-warm-white placeholder:text-warm-white/50 focus:border-accent focus-visible:ring-accent"
                />
              </div>
              
              <Button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {isSubmitting ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Subscribing...
                  </span>
                ) : (
                  <span className="flex items-center">
                    Subscribe 
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </span>
                )}
              </Button>
            </form>
            
            <div className="mt-8">
              <h5 className="text-warm-white font-medium mb-4">Follow Us</h5>
              
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-warm-white/10 flex items-center justify-center text-warm-white/70 hover:bg-accent hover:text-accent-foreground smooth-transition"
                    aria-label={`Follow us on ${social.name}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-warm-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-warm-white/50 text-sm mb-4 md:mb-0">
            <p>© {new Date().getFullYear()} Rhythm Refined Dance Studio. All rights reserved.</p>
            <p className="mt-1">
              <span>Designed & Developed by </span>
              <span className="text-accent">HEMAVATHI - Dream Team Services</span>
            </p>
          </div>
          
          <div className="flex items-center">
            <Button 
              variant="elegantOutline" 
              size="sm"
              className="text-warm-white border-warm-white/20 hover:bg-warm-white/10"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Back to Top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default EnhancedFooter;
