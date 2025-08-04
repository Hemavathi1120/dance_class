import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactSection = () => {
  return (
    <section className="py-20 px-6 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-5xl font-light text-deep-charcoal mb-6">
              Start Your <span className="hero-text font-bold">Journey</span>
            </h2>
            
            <p className="text-xl text-soft-gray mb-8 leading-relaxed">
              Ready to begin your dance journey? Contact us today to schedule a trial class 
              or learn more about our programs.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-deep-charcoal">Studio Location</h3>
                  <p className="text-soft-gray">123 Dance Avenue, Arts District, NY 10001</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-deep-charcoal">Phone</h3>
                  <p className="text-soft-gray">(555) 123-DANCE</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-deep-charcoal">Email</h3>
                  <p className="text-soft-gray">hello@luxurydance.com</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <h3 className="font-semibold text-deep-charcoal mb-4">Studio Hours</h3>
              <div className="space-y-2 text-soft-gray">
                <p>Monday - Friday: 6:00 AM - 10:00 PM</p>
                <p>Saturday: 8:00 AM - 8:00 PM</p>
                <p>Sunday: 10:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <Card className="border-0 luxury-shadow bg-background/80 backdrop-blur-sm">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-deep-charcoal mb-6">Send us a Message</h3>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-deep-charcoal mb-2">
                      First Name
                    </label>
                    <Input placeholder="Your first name" className="border-border focus:border-accent" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-deep-charcoal mb-2">
                      Last Name
                    </label>
                    <Input placeholder="Your last name" className="border-border focus:border-accent" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-deep-charcoal mb-2">
                    Email
                  </label>
                  <Input type="email" placeholder="your@email.com" className="border-border focus:border-accent" />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-deep-charcoal mb-2">
                    Dance Style Interest
                  </label>
                  <Input placeholder="Ballet, Hip-Hop, Contemporary, etc." className="border-border focus:border-accent" />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-deep-charcoal mb-2">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell us about your dance goals or ask any questions..."
                    className="min-h-[120px] border-border focus:border-accent resize-none"
                  />
                </div>
                
                <Button variant="luxury" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;