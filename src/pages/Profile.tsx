import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, Clock, User, Mail, LogOut } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const Profile = () => {
  const { user, userData, logout, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/signin');
    }
  }, [user, loading, navigate]);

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
          <div className="animate-pulse text-deep-charcoal text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  if (!user || !userData) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20 pb-20 px-6 bg-warm-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-light text-deep-charcoal mb-4">
              Your <span className="hero-text font-bold">Profile</span>
            </h1>
            <p className="text-xl text-soft-gray">
              Manage your account and view your dance journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="md:col-span-2 space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
                <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={userData.profileImage} />
                      <AvatarFallback className="bg-accent text-accent-foreground text-lg">
                        {userData.fullName?.charAt(0) || userData.email.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-2xl text-deep-charcoal">
                        {userData.fullName || 'Dance Student'}
                      </CardTitle>
                      <CardDescription className="flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span>{userData.email}</span>
                      </CardDescription>
                    </div>
                  </div>
                  <div className="ml-auto">
                    <Badge variant={userData.role === 'admin' ? 'default' : 'secondary'}>
                      {userData.role === 'admin' ? 'Administrator' : 'Student'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2 text-soft-gray">
                      <User className="w-4 h-4" />
                      <span>Member since {userData.createdAt.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-soft-gray">
                      <Clock className="w-4 h-4" />
                      <span>Last login: {userData.lastLogin?.toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Classes */}
              <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CalendarDays className="w-5 h-5" />
                    <span>Upcoming Classes</span>
                  </CardTitle>
                  <CardDescription>
                    Your scheduled dance classes and bookings.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <p className="text-soft-gray">No upcoming classes scheduled.</p>
                    <Button variant="elegantOutline" className="mt-4" onClick={() => navigate('/classes')}>
                      Browse Classes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="luxury" className="w-full" onClick={() => navigate('/classes')}>
                    Book a Class
                  </Button>
                  <Button variant="elegantOutline" className="w-full" onClick={() => navigate('/instructors')}>
                    View Instructors
                  </Button>
                  <Button variant="elegantOutline" className="w-full" onClick={() => navigate('/gallery')}>
                    Browse Gallery
                  </Button>
                  {userData.role === 'admin' && (
                    <Button variant="secondary" className="w-full" onClick={() => navigate('/admin')}>
                      Admin Dashboard
                    </Button>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
                <CardHeader>
                  <CardTitle>Account</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant="outline" 
                    className="w-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;