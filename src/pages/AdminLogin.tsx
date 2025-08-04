import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Shield, ArrowLeft } from 'lucide-react';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { signIn, user, userData } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (user && userData) {
      if (userData.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/admin/access-denied');
      }
    }
  }, [user, userData, navigate]);

  const createAdminUser = async (userUid: string, email: string) => {
    try {
      // Check if user document exists
      const userDocRef = doc(db, 'users', userUid);
      const userDoc = await getDoc(userDocRef);
      
      if (!userDoc.exists()) {
        // Create admin user document
        await setDoc(userDocRef, {
          uid: userUid,
          email: email,
          role: 'admin',
          fullName: 'Dance Studio Admin',
          createdAt: new Date(),
          lastLogin: new Date()
        });
        console.log('Admin user created in Firestore');
      } else {
        // Update existing user to admin role if needed
        const userData = userDoc.data();
        if (userData.role !== 'admin') {
          await setDoc(userDocRef, {
            ...userData,
            role: 'admin',
            lastLogin: new Date()
          }, { merge: true });
          console.log('User role updated to admin');
        }
      }
    } catch (error) {
      console.error('Error creating/updating admin user:', error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await signIn(credentials.email, credentials.password);
      
      // If login successful, the useEffect will handle navigation
      toast({
        title: "Admin login successful",
        description: "Welcome to the admin dashboard.",
      });
    } catch (error: any) {
      console.error('Login error:', error);
      
          // Handle admin user creation for first-time setup
          if (credentials.email === 'dance@c.com' && credentials.password === 'dance@c.com') {
            console.log('Admin credentials detected, user may need to be created in Firebase Auth first');
          }
      
      toast({
        title: "Login failed",
        description: error.message || "Invalid admin credentials.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
            <Shield className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-3xl font-light text-deep-charcoal mb-2">
            Admin <span className="hero-text font-bold">Portal</span>
          </h1>
          <p className="text-soft-gray">
            Enter your admin credentials to access the dashboard.
          </p>
        </div>

        <Card className="bg-white/80 backdrop-blur-sm border-accent/20">
          <CardHeader>
            <CardTitle className="text-xl text-deep-charcoal">Administrator Login</CardTitle>
            <CardDescription>
              Access restricted to authorized personnel only.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-email">Email</Label>
                <Input
                  id="admin-email"
                  type="email"
                  placeholder="admin@email.com"
                  value={credentials.email}
                  onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-password">Password</Label>
                <Input
                  id="admin-password"
                  type="password"
                  placeholder="Enter admin password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full" 
                variant="luxury"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Access Dashboard'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="text-soft-gray hover:text-deep-charcoal"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Website
          </Button>
        </div>

        <div className="mt-8 p-4 bg-accent/5 rounded-lg">
          <p className="text-xs text-soft-gray text-center">
            Demo Admin Credentials:<br />
            Email: dance@c.com<br />
            Password: dance@c.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;