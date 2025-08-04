const Footer = () => {
  return (
    <footer className="bg-deep-charcoal text-warm-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-warm-white">Luxury</span>
              <span className="hero-text">Dance</span>
            </h3>
            <p className="text-warm-white/70 leading-relaxed">
              Where artistry meets excellence. Join our world-class dance community and discover your potential.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Classes", "Instructors", "Schedule", "Gallery", "Events"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-warm-white/70 hover:text-accent smooth-transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Programs</h4>
            <ul className="space-y-2">
              {["Ballet", "Contemporary", "Hip-Hop", "Jazz", "Private Lessons", "Workshops"].map((program) => (
                <li key={program}>
                  <a href="#classes" className="text-warm-white/70 hover:text-accent smooth-transition">
                    {program}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-warm-white/70">
              <p>123 Dance Avenue<br />Arts District, NY 10001</p>
              <p>(555) 123-DANCE</p>
              <p>hello@luxurydance.com</p>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {["instagram", "facebook", "youtube", "tiktok"].map((social) => (
                <a
                  key={social}
                  href={`#${social}`}
                  className="w-10 h-10 bg-warm-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground smooth-transition"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current"></div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-warm-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-warm-white/50 text-sm">
            © 2024 Luxury Dance Studio. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#privacy" className="text-warm-white/50 hover:text-accent text-sm smooth-transition">
              Privacy Policy
            </a>
            <a href="#terms" className="text-warm-white/50 hover:text-accent text-sm smooth-transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;