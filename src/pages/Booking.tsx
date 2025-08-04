import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, User, Phone, Mail } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import { useLocation, useNavigate } from "react-router-dom";

interface BookingForm {
  fullName: string;
  email: string;
  phone: string;
  classType: string;
  preferredDate: string;
  preferredTime: string;
  experience: string;
  message: string;
}

const BookingPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<BookingForm>({
    fullName: "",
    email: user?.email || "",
    phone: "",
    classType: "",
    preferredDate: "",
    preferredTime: "",
    experience: "",
    message: ""
  });
  
  // Parse query parameters for pre-selected class type
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const classType = urlParams.get('classType');
    if (classType) {
      setFormData(prev => ({
        ...prev,
        classType
      }));
    }
  }, [location]);

  const classTypes = [
    "Ballet Fundamentals",
    "Contemporary Flow",
    "Jazz Dynamics",
    "Hip-Hop Groove",
    "Latin Rhythm",
    "Ballroom Elegance",
    "Private Lesson"
  ];

  const timeSlots = [
    "9:00 AM", "10:30 AM", "12:00 PM", 
    "2:00 PM", "3:30 PM", "5:00 PM", 
    "6:30 PM", "8:00 PM"
  ];

  const experienceLevels = [
    "Complete Beginner",
    "Some Experience",
    "Intermediate",
    "Advanced"
  ];

  const handleInputChange = (field: keyof BookingForm, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, "bookings"), {
        ...formData,
        userId: user?.uid || null,
        status: "pending",
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });

      toast({
        title: "Booking Request Submitted!",
        description: "We'll contact you within 24 hours to confirm your class.",
      });

      // Reset form
      setFormData({
        fullName: "",
        email: user?.email || "",
        phone: "",
        classType: "",
        preferredDate: "",
        preferredTime: "",
        experience: "",
        message: ""
      });
    } catch (error) {
      console.error("Error submitting booking:", error);
      toast({
        title: "Booking Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-16 bg-gradient-to-br from-background via-background/50 to-accent/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            Book Your <span className="hero-text">Dance Experience</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to start your dance journey? Fill out the form below to book a trial class or schedule a private lesson with our expert instructors.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card className="shadow-md border-border/50 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Class Information</CardTitle>
                <CardDescription>
                  Information about our classes and booking process
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Available Class Types</h3>
                  <ul className="space-y-2">
                    {classTypes.map((type) => (
                      <li key={type} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                        {type}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg mb-2">Booking Process</h3>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                    <li>Fill out the booking request form</li>
                    <li>Our team will review your request within 24 hours</li>
                    <li>We'll send you a confirmation email with payment details</li>
                    <li>Complete your payment to secure your spot</li>
                    <li>Arrive 10-15 minutes before your scheduled class</li>
                  </ol>
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg mb-2">What to Bring</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>Comfortable clothing suitable for movement</li>
                    <li>Appropriate dance shoes (if you have them)</li>
                    <li>Water bottle</li>
                    <li>Small towel</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md border-border/50 bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>If you have any questions about classes or bookings, please don't hesitate to contact us:</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-accent" />
                    <span>(555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-accent" />
                    <span>bookings@rhythmrefined.com</span>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full" 
                  onClick={() => navigate('/contact')}
                >
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-3">
            <Card className="shadow-xl border-border/50">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl">Class Booking Request</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll contact you to confirm your booking
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Full Name *
                      </Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        Class Type *
                      </Label>
                      <Select value={formData.classType} onValueChange={(value) => handleInputChange("classType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a class type" />
                        </SelectTrigger>
                        <SelectContent>
                          {classTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="preferredDate" className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Preferred Date *
                      </Label>
                      <Input
                        id="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => handleInputChange("preferredDate", e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Preferred Time *
                      </Label>
                      <Select value={formData.preferredTime} onValueChange={(value) => handleInputChange("preferredTime", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select preferred time" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Experience Level *</Label>
                    <Select value={formData.experience} onValueChange={(value) => handleInputChange("experience", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        {experienceLevels.map((level) => (
                          <SelectItem key={level} value={level}>
                            {level}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Message</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Any specific requests or questions about the class?"
                      rows={4}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    variant="luxury" 
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Book Your Class"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
