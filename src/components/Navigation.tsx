import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { 
  User, 
  LogOut, 
  Shield, 
  Calendar, 
  Clock, 
  ChevronDown,
  CalendarCheck
} from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, userData, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Classes", href: "/classes" },
    { name: "Instructors", href: "/instructors" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" }
  ];
  
  const [bookingPopupOpen, setBookingPopupOpen] = useState(false);
  
  const classTypes = [
    "Ballet Fundamentals",
    "Contemporary Flow",
    "Jazz Dynamics",
    "Hip-Hop Groove",
    "Latin Rhythm",
    "Ballroom Elegance",
    "Private Lesson"
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold">
              <span className="text-deep-charcoal">Luxury</span>
              <span className="hero-text">Dance</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-deep-charcoal hover:text-accent smooth-transition font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Booking Dropdown */}
            <DropdownMenu open={bookingPopupOpen} onOpenChange={setBookingPopupOpen}>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="default" 
                  size="sm" 
                  className="flex items-center gap-1 bg-gradient-to-r from-accent to-accent-foreground hover:opacity-90 text-white font-medium shadow-lg hover:shadow-xl transition-all"
                >
                  <CalendarCheck className="mr-1 h-4 w-4" />
                  Book Now
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 p-2" align="end">
                <div className="p-3">
                  <p className="font-medium text-lg mb-2">Quick Book a Class</p>
                  <p className="text-sm text-muted-foreground mb-4">Choose a class type to book or view schedule:</p>
                </div>
                <DropdownMenuSeparator />
                <div className="grid grid-cols-1 gap-1 px-1">
                  {classTypes.map((classType) => (
                    <DropdownMenuItem 
                      key={classType} 
                      onClick={() => {
                        navigate(`/booking?classType=${encodeURIComponent(classType)}`);
                        setBookingPopupOpen(false);
                      }}
                      className="p-2 rounded-md hover:bg-accent/10"
                    >
                      <Calendar className="mr-2 h-4 w-4 text-accent" />
                      {classType}
                    </DropdownMenuItem>
                  ))}
                </div>
                <DropdownMenuSeparator className="my-2" />
                <div className="p-2">
                  <Button 
                    variant="default" 
                    className="w-full bg-gradient-to-r from-accent to-accent-foreground text-white font-medium"
                    onClick={() => {
                      navigate('/booking');
                      setBookingPopupOpen(false);
                    }}
                  >
                    <Clock className="mr-2 h-4 w-4" />
                    View Complete Schedule
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
            
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={userData?.profileImage} />
                      <AvatarFallback className="bg-accent text-accent-foreground">
                        {userData?.fullName?.charAt(0) || user.email?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">{userData?.fullName || 'Dance Student'}</p>
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  {userData?.role === 'admin' && (
                    <DropdownMenuItem onClick={() => navigate('/admin/dashboard')}>
                      <Shield className="mr-2 h-4 w-4" />
                      Admin Dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate('/signin')}>
                  Sign In
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-deep-charcoal hover:text-accent smooth-transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-deep-charcoal hover:text-accent smooth-transition font-medium px-4 py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              {/* Quick booking options in mobile menu */}
              <div className="px-4 pt-4 border-t border-border/50">
                <div className="mb-4">
                  <p className="font-medium text-sm mb-3">Book a Class</p>
                  
                  {/* Prominent Book Now button */}
                  <Button 
                    variant="default" 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-accent to-accent-foreground hover:opacity-90 text-white font-medium mb-4 shadow-md"
                    onClick={() => { 
                      navigate('/booking'); 
                      setIsOpen(false); 
                    }}
                  >
                    <CalendarCheck className="mr-2 h-5 w-5" />
                    Book Your Class Now
                  </Button>
                  
                  <p className="text-xs text-muted-foreground mb-2">Quick select by class type:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {classTypes.slice(0, 4).map((classType) => (
                      <Button 
                        key={classType} 
                        variant="outline" 
                        size="sm" 
                        className="justify-start text-xs" 
                        onClick={() => { 
                          navigate(`/booking?classType=${encodeURIComponent(classType)}`); 
                          setIsOpen(false); 
                        }}
                      >
                        <Calendar className="mr-1 h-3 w-3" />
                        {classType}
                      </Button>
                    ))}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="justify-start mt-2 text-xs" 
                    onClick={() => { 
                      navigate('/booking'); 
                      setIsOpen(false); 
                    }}
                  >
                    <Clock className="mr-2 h-4 w-4" />
                    View All Classes
                  </Button>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2 px-4 pt-4 border-t border-border/50">
                {user ? (
                  <>
                    <Button variant="ghost" size="sm" className="justify-start" onClick={() => { navigate('/profile'); setIsOpen(false); }}>
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Button>
                    {userData?.role === 'admin' && (
                      <Button variant="ghost" size="sm" className="justify-start" onClick={() => { navigate('/admin/dashboard'); setIsOpen(false); }}>
                        <Shield className="mr-2 h-4 w-4" />
                        Admin Dashboard
                      </Button>
                    )}
                    <Button variant="outline" size="sm" className="justify-start text-destructive border-destructive" onClick={() => { logout(); setIsOpen(false); }}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="ghost" size="sm" className="justify-start" onClick={() => { navigate('/signin'); setIsOpen(false); }}>
                      Sign In
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;