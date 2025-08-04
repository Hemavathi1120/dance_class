import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldX, ArrowLeft, Home } from 'lucide-react';

const AccessDenied = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-destructive/10 rounded-full mb-4">
            <ShieldX className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-3xl font-light text-deep-charcoal mb-2">
            Access <span className="text-destructive font-bold">Denied</span>
          </h1>
          <p className="text-soft-gray">
            You don't have permission to access the admin dashboard.
          </p>
        </div>

        <Card className="bg-white/80 backdrop-blur-sm border-destructive/20">
          <CardHeader>
            <CardTitle className="text-xl text-deep-charcoal text-center">Insufficient Privileges</CardTitle>
            <CardDescription className="text-center">
              Administrator access is required to view this page. Please contact the system administrator if you believe this is an error.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              variant="luxury" 
              className="w-full"
              onClick={() => navigate('/profile')}
            >
              <Home className="w-4 h-4 mr-2" />
              Go to Profile
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => navigate('/')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Website
            </Button>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-xs text-soft-gray">
            For administrative access, please contact the dance studio management.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;