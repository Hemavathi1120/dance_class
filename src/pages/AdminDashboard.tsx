import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Calendar, 
  Image, 
  Settings, 
  BarChart, 
  LogOut,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import BookingManagement from '@/components/BookingManagement';

interface Instructor {
  id: string;
  name: string;
  bio: string;
  profileImage: string;
  demoVideo?: string;
  createdAt: Date;
}

interface Schedule {
  id: string;
  className: string;
  instructor: string;
  dateTime: Date;
  level: string;
  bookingLink: string;
  createdAt: Date;
}

interface Event {
  id: string;
  name: string;
  date: Date;
  description: string;
  media: string[];
  createdAt: Date;
}

interface GalleryItem {
  id: string;
  mediaUrl: string;
  caption?: string;
  type: 'image' | 'video';
  createdAt: Date;
}

const AdminDashboard = () => {
  const { user, userData, logout } = useAuth();
  const navigate = useNavigate();
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/admin');
      return;
    }

    if (userData && userData.role !== 'admin') {
      navigate('/admin/access-denied');
      return;
    }

    // Set up real-time listeners for all collections
    const unsubscribeInstructors = onSnapshot(
      query(collection(db, 'instructors'), orderBy('createdAt', 'desc')),
      (snapshot) => {
        const instructorData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate()
        })) as Instructor[];
        setInstructors(instructorData);
      }
    );

    const unsubscribeSchedules = onSnapshot(
      query(collection(db, 'schedules'), orderBy('dateTime', 'asc')),
      (snapshot) => {
        const scheduleData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          dateTime: doc.data().dateTime?.toDate(),
          createdAt: doc.data().createdAt?.toDate()
        })) as Schedule[];
        setSchedules(scheduleData);
      }
    );

    const unsubscribeEvents = onSnapshot(
      query(collection(db, 'events'), orderBy('date', 'desc')),
      (snapshot) => {
        const eventData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          date: doc.data().date?.toDate(),
          createdAt: doc.data().createdAt?.toDate()
        })) as Event[];
        setEvents(eventData);
      }
    );

    const unsubscribeGallery = onSnapshot(
      query(collection(db, 'gallery'), orderBy('createdAt', 'desc')),
      (snapshot) => {
        const galleryData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate()
        })) as GalleryItem[];
        setGallery(galleryData);
      }
    );

    setLoading(false);

    return () => {
      unsubscribeInstructors();
      unsubscribeSchedules();
      unsubscribeEvents();
      unsubscribeGallery();
    };
  }, [user, userData, navigate]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse text-deep-charcoal text-xl">Loading Dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-accent/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-light text-deep-charcoal">
                Admin <span className="hero-text font-bold">Dashboard</span>
              </h1>
              <p className="text-soft-gray">Welcome back, {userData?.fullName}</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-accent/10 text-accent">
                Administrator
              </Badge>
              <Button variant="outline" onClick={() => navigate('/')}>
                View Website
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-soft-gray">Instructors</p>
                  <p className="text-2xl font-bold text-deep-charcoal">{instructors.length}</p>
                </div>
                <Users className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-soft-gray">Scheduled Classes</p>
                  <p className="text-2xl font-bold text-deep-charcoal">{schedules.length}</p>
                </div>
                <Calendar className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-soft-gray">Events</p>
                  <p className="text-2xl font-bold text-deep-charcoal">{events.length}</p>
                </div>
                <BarChart className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-soft-gray">Gallery Items</p>
                  <p className="text-2xl font-bold text-deep-charcoal">{gallery.length}</p>
                </div>
                <Image className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="instructors">Instructors</TabsTrigger>
            <TabsTrigger value="schedules">Schedules</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
          </TabsList>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <BookingManagement />
          </TabsContent>

          {/* Instructors Tab */}
          <TabsContent value="instructors">
            <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Instructors Management</CardTitle>
                  <CardDescription>
                    Manage dance instructors and their profiles.
                  </CardDescription>
                </div>
                <Button variant="luxury">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Instructor
                </Button>
              </CardHeader>
              <CardContent>
                {instructors.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="w-12 h-12 text-accent/50 mx-auto mb-4" />
                    <p className="text-soft-gray">No instructors added yet.</p>
                    <Button variant="elegantOutline" className="mt-4">
                      Add Your First Instructor
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {instructors.map((instructor) => (
                      <div key={instructor.id} className="flex items-center justify-between p-4 border border-accent/10 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <img 
                            src={instructor.profileImage} 
                            alt={instructor.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <h3 className="font-medium text-deep-charcoal">{instructor.name}</h3>
                            <p className="text-sm text-soft-gray">{instructor.bio.substring(0, 100)}...</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Similar structure for other tabs */}
          <TabsContent value="schedules">
            <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Schedule Management</CardTitle>
                  <CardDescription>
                    Manage class schedules and bookings.
                  </CardDescription>
                </div>
                <Button variant="luxury">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Schedule
                </Button>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-accent/50 mx-auto mb-4" />
                  <p className="text-soft-gray">Schedule management coming soon.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events">
            <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Events Management</CardTitle>
                  <CardDescription>
                    Manage recitals, workshops, and special events.
                  </CardDescription>
                </div>
                <Button variant="luxury">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Event
                </Button>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart className="w-12 h-12 text-accent/50 mx-auto mb-4" />
                  <p className="text-soft-gray">Events management coming soon.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gallery">
            <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Gallery Management</CardTitle>
                  <CardDescription>
                    Manage photos and videos in the gallery.
                  </CardDescription>
                </div>
                <Button variant="luxury">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Media
                </Button>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Image className="w-12 h-12 text-accent/50 mx-auto mb-4" />
                  <p className="text-soft-gray">Gallery management coming soon.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;